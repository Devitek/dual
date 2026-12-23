// Journal des compositions vidéo en attente (#261).
//
// Quand une composition PiP démarre (commitRecordingIfDone), on écrit une entrée
// dans un fichier JSON persistant (documentDirectory). Si le process meurt pendant
// la composition (arrière-plan agressif Samsung, arrêt forcé...), l'entrée reste.
// Au lancement suivant, resumePendingCompositions relit le journal et relance
// chaque composition avec les paramètres d'origine.
//
// Stockage identique au registre de cache-purge (#255, #265) : fichier JSON dans
// documents/, identifiant de session sur chaque entrée.
//
// Garde-fou anti-boucle : compteur de tentatives par entrée. Au-delà de 2 échecs
// (brut corrompu, crash du composeur), on sauvegarde les originaux et on retire
// l'entrée.
import { Directory, File, Paths } from 'expo-file-system';

import { toFileUri } from '../utils/fileSystem';
import type { VideoComposeOptions } from './pipComposer';

/** Identifiant de cette session (chargement du module = démarrage du process JS), comme cachePurge. */
const SESSION_ID = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const JOURNAL_NAME = 'pending-compositions.json';

/** Nombre maximal de tentatives avant repli sur les originaux. */
export const MAX_RETRIES = 2;

export interface JournalEntry {
  id: string;
  session: string;
  primaryPath: string;
  secondaryPath: string;
  params: VideoComposeOptions;
  attempts: number;
  createdAt: number;
  /** Repli sur les originaux : le brut principal est déjà en galerie (ne pas le doubler). */
  primarySaved?: boolean;
}

/** Dépendances injectables (tests). */
export interface PendingDeps {
  session: string;
  readJournal(): string | null;
  writeJournal(content: string): void;
}

function journalFile(): File {
  return new File(Paths.document, JOURNAL_NAME);
}

const defaultDeps: PendingDeps = {
  session: SESSION_ID,
  readJournal() {
    const f = journalFile();
    return f.exists ? f.textSync() : null;
  },
  writeJournal(content) {
    const f = journalFile();
    if (!f.exists) f.create();
    f.write(content);
  },
};

function isValidEntry(e: unknown): e is JournalEntry {
  if (typeof e !== 'object' || e == null) return false;
  const r = e as Record<string, unknown>;
  return (
    typeof r.id === 'string' &&
    typeof r.session === 'string' &&
    typeof r.primaryPath === 'string' &&
    typeof r.secondaryPath === 'string' &&
    typeof r.params === 'object' &&
    r.params != null &&
    typeof r.attempts === 'number' &&
    typeof r.createdAt === 'number' &&
    (r.primarySaved === undefined || typeof r.primarySaved === 'boolean')
  );
}

function readEntries(deps: PendingDeps): JournalEntry[] {
  try {
    const raw = deps.readJournal();
    if (raw == null) return [];
    const parsed = JSON.parse(raw) as { entries?: unknown };
    if (!Array.isArray(parsed.entries)) return [];
    return parsed.entries.filter(isValidEntry);
  } catch {
    return [];
  }
}

function writeEntries(entries: JournalEntry[], deps: PendingDeps): void {
  deps.writeJournal(JSON.stringify({ v: 1, entries }));
}

/** Lit toutes les entrées valides du journal. Ne lève jamais. */
export function readPendingCompositions(deps: PendingDeps = defaultDeps): JournalEntry[] {
  return readEntries(deps);
}

/**
 * Écrit une entrée de journal AVANT de lancer la composition.
 * Renvoie l'identifiant de l'entrée (pour la retirer après).
 * Ne lève jamais : en cas d'erreur d'écriture, renvoie l'id quand même
 * (la composition se lance, le journal sera vide au pire).
 */
export function addPendingComposition(
  primaryPath: string,
  secondaryPath: string,
  params: VideoComposeOptions,
  deps: PendingDeps = defaultDeps,
): string {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const entry: JournalEntry = {
    id,
    session: deps.session,
    primaryPath,
    secondaryPath,
    params,
    attempts: 0,
    createdAt: Date.now(),
  };
  try {
    const entries = readEntries(deps);
    entries.push(entry);
    writeEntries(entries, deps);
  } catch {
    // Journal non inscriptible : la composition se lance quand même,
    // mais ne sera pas reprise si le process meurt.
  }
  return id;
}

/** Retire une entrée du journal (composition terminée ou repliée). Ne lève jamais. */
export function removePendingComposition(id: string, deps: PendingDeps = defaultDeps): void {
  try {
    const entries = readEntries(deps);
    const filtered = entries.filter((e) => e.id !== id);
    writeEntries(filtered, deps);
  } catch {
    // Sans gravité : l'entrée sera traitée de nouveau au prochain lancement.
  }
}

/**
 * Renvoie l'ensemble des URIs `file://` de bruts référencés par le journal.
 * Sert à exclure ces fichiers de la récupération manuelle (#244, #261 point 3).
 */
export function getPendingRawUris(deps: PendingDeps = defaultDeps): Set<string> {
  const uris = new Set<string>();
  for (const entry of readEntries(deps)) {
    uris.add(toFileUri(entry.primaryPath));
    uris.add(toFileUri(entry.secondaryPath));
  }
  return uris;
}

// ----------------------------------------------------------------- resume ----

/** Dépendances pour la reprise au lancement (composition + fichiers). */
export interface ResumeDeps {
  compose: (primaryUri: string, secondaryUri: string, opts: VideoComposeOptions) => Promise<string>;
  /** Sauvegarde un fichier brut dans la galerie (MediaStore). */
  persist: (uri: string) => Promise<void>;
  fileExists: (path: string) => boolean;
  listCache: () => (Directory | File)[];
  removeFile: (uri: string) => void;
  /** Supprime les bruts une fois la vidéo en galerie (garde-fou cache de deleteRawFiles). */
  discardRaws: (paths: string[]) => void;
  waitForeground: () => Promise<void>;
  isFgsNotAllowed: (error: unknown) => boolean;
  /** Accès au journal (injectable pour les tests, deps par défaut sinon). */
  journal?: PendingDeps;
}

export interface ResumeResult {
  resumed: number;
  fallback: number;
  skipped: number;
}

const PIP_TEMP_PATTERN = /^pip_.*\.mp4$/i;

/** Supprime les sorties partielles du composeur (pip_*.mp4) du cache. */
function cleanPipTemps(deps: ResumeDeps): void {
  try {
    for (const entry of deps.listCache()) {
      if (entry instanceof File && PIP_TEMP_PATTERN.test(entry.name)) {
        try {
          deps.removeFile(entry.uri);
        } catch {
          // Fichier verrouillé ou disparu : sans gravité.
        }
      }
    }
  } catch {
    // Cache illisible : on tente la composition quand même.
  }
}

/** Met à jour le compteur de tentatives d'une entrée (persisté AVANT la compo). */
function incrementAttempts(id: string, jDeps: PendingDeps): void {
  try {
    const entries = readEntries(jDeps);
    const entry = entries.find((e) => e.id === id);
    if (entry != null) {
      entry.attempts += 1;
      writeEntries(entries, jDeps);
    }
  } catch {
    // Sans gravité : le compteur ne sera pas incrémenté, mais la compo
    // se lance quand même. Au pire, un essai supplémentaire.
  }
}

/** Note que le brut principal est en galerie (repli partiel : seul le secondaire reste à sauver). */
function markPrimarySaved(id: string, jDeps: PendingDeps): void {
  try {
    const entries = readEntries(jDeps);
    const entry = entries.find((e) => e.id === id);
    if (entry != null) {
      entry.primarySaved = true;
      writeEntries(entries, jDeps);
    }
  } catch {
    // Sans gravité : au pire, le principal sera sauvegardé une seconde fois.
  }
}

/**
 * Reprend les compositions interrompues par la mort du process (#261).
 *
 * Pour chaque entrée d'une session PRÉCÉDENTE :
 *  - bruts disparus : retire l'entrée ;
 *  - tentatives >= MAX_RETRIES : sauvegarde les originaux, retire l'entrée ;
 *  - sinon : incrémente le compteur, nettoie les fichiers temporaires pip_*,
 *    tente la composition avec les paramètres d'origine.
 * Une fois la vidéo en galerie (composée ou originaux), les bruts sont supprimés :
 * la reprise ne les ajoute pas à la galerie de session, plus rien ne les référence,
 * et ils ne doivent pas réapparaître dans la récupération manuelle (#244).
 *
 * Chaque entrée est traitée séquentiellement (un seul Foreground Service à la fois).
 */
export async function resumePendingCompositions(deps: ResumeDeps): Promise<ResumeResult> {
  const jDeps = deps.journal ?? defaultDeps;
  const result: ResumeResult = { resumed: 0, fallback: 0, skipped: 0 };
  const entries = readEntries(jDeps);
  const toResume = entries.filter((e) => e.session !== jDeps.session);
  if (toResume.length === 0) return result;

  for (const entry of toResume) {
    const primaryExists = deps.fileExists(entry.primaryPath);
    const secondaryExists = deps.fileExists(entry.secondaryPath);

    // Bruts disparus (nettoyage Android, utilisateur...) : entrée obsolète.
    if (!primaryExists || !secondaryExists) {
      removePendingComposition(entry.id, jDeps);
      result.skipped += 1;
      continue;
    }

    // Garde-fou anti-boucle : trop de tentatives, repli sur les originaux.
    if (entry.attempts >= MAX_RETRIES) {
      try {
        // Le principal peut déjà être en galerie (repli précédent interrompu
        // après lui) : ne pas le sauvegarder une seconde fois.
        if (entry.primarySaved !== true) {
          await deps.persist(toFileUri(entry.primaryPath));
          markPrimarySaved(entry.id, jDeps);
        }
        await deps.persist(toFileUri(entry.secondaryPath));
        result.fallback += 1;
      } catch {
        // Sauvegarde des originaux échouée : l'entrée reste pour un prochain essai.
        result.skipped += 1;
        continue;
      }
      removePendingComposition(entry.id, jDeps);
      deps.discardRaws([entry.primaryPath, entry.secondaryPath]);
      continue;
    }

    // Incrémenter AVANT de composer (si le process meurt pendant la compo,
    // le compteur est déjà à jour au prochain lancement).
    incrementAttempts(entry.id, jDeps);

    // Nettoyer les sorties partielles du composeur précédent.
    cleanPipTemps(deps);

    try {
      const primaryUri = toFileUri(entry.primaryPath);
      const secondaryUri = toFileUri(entry.secondaryPath);
      try {
        await deps.compose(primaryUri, secondaryUri, entry.params);
      } catch (error) {
        // Refus du Foreground Service (arrière-plan) : attendre le premier plan.
        if (!deps.isFgsNotAllowed(error)) throw error;
        await deps.waitForeground();
        await deps.compose(primaryUri, secondaryUri, entry.params);
      }
      removePendingComposition(entry.id, jDeps);
      deps.discardRaws([entry.primaryPath, entry.secondaryPath]);
      result.resumed += 1;
    } catch {
      // Échec de composition : l'entrée reste avec le compteur incrémenté.
      // Au prochain lancement, on réessaiera (ou on tombera dans le repli).
    }
  }
  return result;
}

/** Reprise de ce process JS : une seule, partagée tant qu'elle tourne. */
let processResume: Promise<ResumeResult> | null = null;
let processResumeDone = false;

/**
 * Reprise au lancement, AU PLUS UNE FOIS par process JS. L'écran peut être recréé
 * dans le même process (app retirée des récents pendant une composition, que le
 * Foreground Service garde en vie, puis rouverte) : une seconde reprise composerait
 * la même vidéo en double et supprimerait le fichier temporaire de la première.
 *  - reprise en cours : renvoie la même promesse (le nouvel écran voit le
 *    traitement et reçoit la notification) ;
 *  - reprise terminée : rien à faire, les échecs attendent le prochain lancement.
 */
export function resumePendingCompositionsOnce(deps: ResumeDeps): Promise<ResumeResult> {
  if (processResumeDone) return Promise.resolve({ resumed: 0, fallback: 0, skipped: 0 });
  processResume ??= resumePendingCompositions(deps).finally(() => {
    processResumeDone = true;
  });
  return processResume;
}

/** Tests uniquement. */
export function resetProcessResumeForTests(): void {
  processResume = null;
  processResumeDone = false;
}
