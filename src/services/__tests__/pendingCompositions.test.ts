/**
 * Journal des compositions en attente (#261). Invariants :
 *  - une entrée écrite avant la composition est lisible après ;
 *  - une entrée retirée n'apparaît plus ;
 *  - la reprise ne touche qu'aux entrées des sessions PRÉCÉDENTES ;
 *  - après MAX_RETRIES échecs, repli sur les originaux ;
 *  - bruts disparus : entrée retirée, pas de composition ;
 *  - vidéo en galerie (composée ou originaux) : bruts supprimés.
 */
import { Directory, File } from 'expo-file-system';

import type { VideoComposeOptions } from '../pipComposer';
import {
  addPendingComposition,
  getPendingRawUris,
  MAX_RETRIES,
  readPendingCompositions,
  removePendingComposition,
  resetProcessResumeForTests,
  resumePendingCompositions,
  resumePendingCompositionsOnce,
  type PendingDeps,
  type ResumeDeps,
} from '../pendingCompositions';

jest.mock('expo-file-system', () => {
  class File {
    uri: string;
    name: string;
    constructor(uri: string) {
      this.uri = uri;
      this.name = uri.split('/').pop() ?? '';
    }
  }
  class Directory {
    uri: string;
    name: string;
    constructor(uri: string) {
      this.uri = uri;
      this.name = uri.split('/').pop() ?? '';
    }
  }
  return { File, Directory, Paths: { document: { uri: 'file:///doc/' }, cache: { uri: 'file:///cache/' } } };
});

const PARAMS: VideoComposeOptions = {
  layout: 'pip',
  corner: 'top-right',
  inset: null,
  watermark: false,
  bitRate: 10_000_000,
  outputRatio: 'full',
  boomerang: false,
  boomerangGif: false,
  saveOriginals: false,
  orientation: 0,
};

const PRIMARY = '/data/user/0/fr.devitek.twinlens/cache/VisionCamera_1.mp4';
const SECONDARY = '/data/user/0/fr.devitek.twinlens/cache/VisionCamera_2.mp4';

function fakeDeps(session: string, journal?: string | null): { deps: PendingDeps; state: { journal: string | null } } {
  const state = { journal: journal ?? null };
  return {
    deps: {
      session,
      readJournal: () => state.journal,
      writeJournal: (c) => {
        state.journal = c;
      },
    },
    state,
  };
}

describe('addPendingComposition / readPendingCompositions', () => {
  it('écrit une entrée complète et la relit', () => {
    const { deps } = fakeDeps('A');
    const id = addPendingComposition(PRIMARY, SECONDARY, PARAMS, deps);
    const entries = readPendingCompositions(deps);
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({
      id,
      session: 'A',
      primaryPath: PRIMARY,
      secondaryPath: SECONDARY,
      params: PARAMS,
      attempts: 0,
    });
    expect(typeof entries[0]!.createdAt).toBe('number');
  });

  it('accepte plusieurs entrées (compositions différentes)', () => {
    const { deps } = fakeDeps('A');
    addPendingComposition(PRIMARY, SECONDARY, PARAMS, deps);
    addPendingComposition('/cache/VC_3.mp4', '/cache/VC_4.mp4', { ...PARAMS, boomerang: true }, deps);
    expect(readPendingCompositions(deps)).toHaveLength(2);
  });
});

describe('removePendingComposition', () => {
  it("retire l'entrée visée et garde les autres", () => {
    const { deps } = fakeDeps('A');
    const id1 = addPendingComposition(PRIMARY, SECONDARY, PARAMS, deps);
    const id2 = addPendingComposition('/cache/VC_3.mp4', '/cache/VC_4.mp4', PARAMS, deps);
    removePendingComposition(id1, deps);
    const left = readPendingCompositions(deps);
    expect(left).toHaveLength(1);
    expect(left[0]!.id).toBe(id2);
  });
});

describe('readPendingCompositions, journal corrompu', () => {
  it('renvoie une liste vide si le JSON est corrompu', () => {
    const { deps } = fakeDeps('A', '{not-json');
    expect(readPendingCompositions(deps)).toEqual([]);
  });

  it('renvoie une liste vide sans journal', () => {
    const { deps } = fakeDeps('A', null);
    expect(readPendingCompositions(deps)).toEqual([]);
  });

  it('ignore les entrées incomplètes', () => {
    const { deps } = fakeDeps('A', JSON.stringify({ v: 1, entries: [{ id: 'x' }, { notAnEntry: true }] }));
    expect(readPendingCompositions(deps)).toEqual([]);
  });
});

describe('getPendingRawUris', () => {
  it('renvoie les URIs file:// de tous les bruts du journal', () => {
    const { deps } = fakeDeps('A');
    addPendingComposition(PRIMARY, SECONDARY, PARAMS, deps);
    const uris = getPendingRawUris(deps);
    expect(uris.has(`file://${PRIMARY}`)).toBe(true);
    expect(uris.has(`file://${SECONDARY}`)).toBe(true);
    expect(uris.size).toBe(2);
  });

  it('renvoie un ensemble vide si le journal est vide', () => {
    const { deps } = fakeDeps('A');
    expect(getPendingRawUris(deps).size).toBe(0);
  });
});

// ------------------------------------------------------------------ resume ---

const CacheFile = File as unknown as new (uri: string) => File & { name: string };

function fakeResumeDeps(
  session: string,
  journal: string | null,
  opts: {
    existingFiles?: Set<string>;
    composeResult?: string;
    composeError?: Error | null;
    fgsError?: boolean;
    persistError?: boolean;
    cacheFiles?: File[];
  } = {},
): {
  resumeDeps: ResumeDeps;
  calls: { composed: string[][]; persisted: string[]; removed: string[]; discarded: string[][]; waited: number };
} {
  const { deps, state } = fakeDeps(session, journal);
  const calls = {
    composed: [] as string[][],
    persisted: [] as string[],
    removed: [] as string[],
    discarded: [] as string[][],
    waited: 0,
  };
  const existing = opts.existingFiles ?? new Set([PRIMARY, SECONDARY]);
  let fgsThrown = false;

  const resumeDeps: ResumeDeps = {
    compose: jest.fn(async (p, s) => {
      if (opts.fgsError && !fgsThrown) {
        fgsThrown = true;
        const err = new Error('FGS') as Error & { code: string };
        err.code = 'E_FGS_NOT_ALLOWED';
        throw err;
      }
      if (opts.composeError) throw opts.composeError;
      calls.composed.push([p, s]);
      return opts.composeResult ?? 'content://media/external/video/123';
    }),
    persist: jest.fn(async (uri) => {
      if (opts.persistError) throw new Error('MediaStore');
      calls.persisted.push(uri);
    }),
    fileExists: (path) => existing.has(path),
    listCache: () => (opts.cacheFiles ?? []) as unknown as (Directory | File)[],
    removeFile: (uri) => {
      calls.removed.push(uri);
    },
    discardRaws: (paths) => {
      calls.discarded.push(paths);
    },
    waitForeground: jest.fn(async () => {
      calls.waited += 1;
    }),
    isFgsNotAllowed: (err) => (err as { code?: string } | null)?.code === 'E_FGS_NOT_ALLOWED',
    journal: {
      ...deps,
      readJournal: () => state.journal,
      writeJournal: (c) => {
        state.journal = c;
      },
    },
  };
  return { resumeDeps, calls };
}

function journalWith(session: string, overrides: Partial<JournalEntry> = {}): string {
  const entry: JournalEntry = {
    id: 'entry-1',
    session,
    primaryPath: PRIMARY,
    secondaryPath: SECONDARY,
    params: PARAMS,
    attempts: 0,
    createdAt: 1000,
    ...overrides,
  };
  return JSON.stringify({ v: 1, entries: [entry] });
}

type JournalEntry = import('../pendingCompositions').JournalEntry;

describe('resumePendingCompositions', () => {
  it('reprend les compositions des sessions précédentes, puis supprime les bruts', async () => {
    const journal = journalWith('OLD');
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal);
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 1, fallback: 0, skipped: 0 });
    expect(calls.composed).toHaveLength(1);
    expect(calls.composed[0]).toEqual([`file://${PRIMARY}`, `file://${SECONDARY}`]);
    expect(readPendingCompositions(resumeDeps.journal)).toEqual([]);
    expect(calls.discarded).toEqual([[PRIMARY, SECONDARY]]);
  });

  it('ne touche JAMAIS aux entrées de la session en cours', async () => {
    const journal = journalWith('CURRENT');
    const { resumeDeps, calls } = fakeResumeDeps('CURRENT', journal);
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 0, fallback: 0, skipped: 0 });
    expect(calls.composed).toHaveLength(0);
    expect(readPendingCompositions(resumeDeps.journal)).toHaveLength(1);
  });

  it('retire les entrées dont les bruts ont disparu', async () => {
    const journal = journalWith('OLD');
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal, { existingFiles: new Set() });
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 0, fallback: 0, skipped: 1 });
    expect(calls.composed).toHaveLength(0);
    expect(readPendingCompositions(resumeDeps.journal)).toEqual([]);
  });

  it('replie sur les originaux après MAX_RETRIES tentatives, puis supprime les bruts', async () => {
    const journal = journalWith('OLD', { attempts: MAX_RETRIES });
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal);
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 0, fallback: 1, skipped: 0 });
    expect(calls.composed).toHaveLength(0);
    expect(calls.persisted).toEqual([`file://${PRIMARY}`, `file://${SECONDARY}`]);
    expect(readPendingCompositions(resumeDeps.journal)).toEqual([]);
    expect(calls.discarded).toEqual([[PRIMARY, SECONDARY]]);
  });

  it('incrémente le compteur AVANT de composer', async () => {
    const journal = journalWith('OLD', { attempts: 0 });
    const { resumeDeps } = fakeResumeDeps('NEW', journal, {
      composeError: new Error('crash'),
    });
    await resumePendingCompositions(resumeDeps);
    const remaining = readPendingCompositions(resumeDeps.journal);
    expect(remaining).toHaveLength(1);
    expect(remaining[0]!.attempts).toBe(1);
  });

  it("échec de composition : l'entrée reste, compteur incrémenté, bruts gardés", async () => {
    const journal = journalWith('OLD', { attempts: 1 });
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal, {
      composeError: new Error('encoder crash'),
    });
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 0, fallback: 0, skipped: 0 });
    expect(calls.composed).toHaveLength(0);
    expect(calls.discarded).toEqual([]);
    const remaining = readPendingCompositions(resumeDeps.journal);
    expect(remaining).toHaveLength(1);
    expect(remaining[0]!.attempts).toBe(2); // repli au prochain lancement
  });

  it('refus du Foreground Service : attend le premier plan et réessaie une fois', async () => {
    const journal = journalWith('OLD');
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal, { fgsError: true });
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 1, fallback: 0, skipped: 0 });
    expect(calls.waited).toBe(1);
    expect(resumeDeps.compose).toHaveBeenCalledTimes(2);
  });

  it('nettoie les sorties partielles pip_*.mp4 avant de composer', async () => {
    const pipTemp = new CacheFile('file:///cache/pip_123.mp4');
    const journal = journalWith('OLD');
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal, {
      cacheFiles: [pipTemp],
    });
    await resumePendingCompositions(resumeDeps);
    expect(calls.removed).toContain('file:///cache/pip_123.mp4');
  });

  it("sauvegarde des originaux échouée : l'entrée et les bruts restent", async () => {
    const journal = journalWith('OLD', { attempts: MAX_RETRIES });
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal, { persistError: true });
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 0, fallback: 0, skipped: 1 });
    expect(readPendingCompositions(resumeDeps.journal)).toHaveLength(1);
    expect(calls.discarded).toEqual([]);
  });

  it('repli partiel (secondaire en échec) : le principal n’est pas sauvegardé deux fois', async () => {
    const journal = journalWith('OLD', { attempts: MAX_RETRIES });
    const { resumeDeps, calls } = fakeResumeDeps('NEW', journal);
    const secondaryUri = `file://${SECONDARY}`;
    let failSecondary = true;
    resumeDeps.persist = jest.fn(async (uri: string) => {
      if (uri === secondaryUri && failSecondary) throw new Error('MediaStore');
      calls.persisted.push(uri);
    });

    // 1er lancement : principal sauvegardé, secondaire en échec, l'entrée reste.
    const first = await resumePendingCompositions(resumeDeps);
    expect(first).toEqual({ resumed: 0, fallback: 0, skipped: 1 });
    expect(readPendingCompositions(resumeDeps.journal)[0]?.primarySaved).toBe(true);
    expect(calls.discarded).toEqual([]);

    // 2e lancement : seul le secondaire est sauvegardé, puis l'entrée est retirée.
    failSecondary = false;
    const second = await resumePendingCompositions(resumeDeps);
    expect(second).toEqual({ resumed: 0, fallback: 1, skipped: 0 });
    expect(calls.persisted).toEqual([`file://${PRIMARY}`, secondaryUri]);
    expect(readPendingCompositions(resumeDeps.journal)).toHaveLength(0);
    expect(calls.discarded).toEqual([[PRIMARY, SECONDARY]]);
  });

  it('journal vide : rien à faire', async () => {
    const { resumeDeps } = fakeResumeDeps('NEW', null);
    const result = await resumePendingCompositions(resumeDeps);
    expect(result).toEqual({ resumed: 0, fallback: 0, skipped: 0 });
  });
});

describe('resumePendingCompositionsOnce (écran recréé dans le même process)', () => {
  beforeEach(() => resetProcessResumeForTests());

  const blockingDeps = (compose: jest.Mock): ResumeDeps => ({
    compose,
    persist: jest.fn(async () => undefined),
    fileExists: () => true,
    listCache: () => [],
    removeFile: jest.fn(),
    discardRaws: jest.fn(),
    waitForeground: jest.fn(async () => undefined),
    isFgsNotAllowed: () => false,
    journal: fakeDeps('courante', journalWith('ancienne')).deps,
  });

  it('reprise en cours : partagée, la vidéo est composée une seule fois', async () => {
    let finish: (uri: string) => void = () => undefined;
    const compose = jest.fn(() => new Promise<string>((resolve) => (finish = resolve)));
    const deps = blockingDeps(compose);
    const first = resumePendingCompositionsOnce(deps);
    const second = resumePendingCompositionsOnce(deps);
    finish('content://media/1');
    expect((await first).resumed).toBe(1);
    expect((await second).resumed).toBe(1);
    expect(compose).toHaveBeenCalledTimes(1);
  });

  it('reprise terminée : un échec attend le prochain lancement, sans nouvel essai', async () => {
    const compose = jest.fn(async () => {
      throw new Error('échec');
    });
    const deps = blockingDeps(compose);
    await resumePendingCompositionsOnce(deps);
    expect(await resumePendingCompositionsOnce(deps)).toEqual({ resumed: 0, fallback: 0, skipped: 0 });
    expect(compose).toHaveBeenCalledTimes(1);
  });
});
