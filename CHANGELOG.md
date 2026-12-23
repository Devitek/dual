# Changelog

## [1.27.0](https://github.com/Devitek/dual/compare/v1.26.2...v1.27.0) (2026-12-23)


### Features

* **video:** resume interrupted compositions at app launch ([#275](https://github.com/Devitek/dual/issues/275)) ([7975797](https://github.com/Devitek/dual/commit/79757978ff0e65a113b5e9f7c7227b7c9e382152)), refs [#274](https://github.com/Devitek/dual/issues/274)


### Bug Fixes

* **video:** resume at most once per process and journal queued videos ([#288](https://github.com/Devitek/dual/issues/288)) ([8c500f2](https://github.com/Devitek/dual/commit/8c500f26c64122f39f0b64970804038c14239912)), refs [#287](https://github.com/Devitek/dual/issues/287)

## [1.26.2](https://github.com/Devitek/dual/compare/v1.26.1...v1.26.2) (2026-11-19)


### Bug Fixes

* **video:** keep recordings when leaving the app mid-recording ([#244](https://github.com/Devitek/dual/issues/244)) ([e4c19a6](https://github.com/Devitek/dual/commit/e4c19a62070449448c8b45dc11a9008d546dfc37))

## [1.26.1](https://github.com/Devitek/dual/compare/v1.26.0...v1.26.1) (2026-11-19)


### Bug Fixes

* **storage:** stop leaking raw captures in the app cache ([#265](https://github.com/Devitek/dual/issues/265)) ([d8d1bad](https://github.com/Devitek/dual/commit/d8d1bada3acac258912f6fff7bb02482aec0168b)), closes [#255](https://github.com/Devitek/dual/issues/255)

## [1.26.0](https://github.com/Devitek/dual/compare/v1.25.1...v1.26.0) (2026-10-01)


### Features

* **camera:** capture orientation follows the physical device ([#174](https://github.com/Devitek/dual/issues/174) phase 1) ([#213](https://github.com/Devitek/dual/issues/213)) ([c9201a7](https://github.com/Devitek/dual/commit/c9201a7e8110d8cad3fb0d6b420a30594e0ef052))
* **camera:** keep the screen awake while the viewfinder is active ([#221](https://github.com/Devitek/dual/issues/221)) ([a97e8b7](https://github.com/Devitek/dual/commit/a97e8b77f7838db2af5cc843e2005eca92b9f5e3)), closes [#214](https://github.com/Devitek/dual/issues/214)


### Bug Fixes

* **camera:** auto-recover the session when it fails to resume after unlock ([#223](https://github.com/Devitek/dual/issues/223)) ([f3939eb](https://github.com/Devitek/dual/commit/f3939eb332dc51be2597772598c7fd976805c2ab)), closes [#222](https://github.com/Devitek/dual/issues/222)
* **camera:** landscape video orientation via MP4 hint, front PiP aligned ([#174](https://github.com/Devitek/dual/issues/174)) ([#220](https://github.com/Devitek/dual/issues/220)) ([971ffb0](https://github.com/Devitek/dual/commit/971ffb0fdfc46132acf6c0dbc3e581974f503309))
* **camera:** orient the composed photo via an EXIF tag, keeping the exact viewfinder framing ([#174](https://github.com/Devitek/dual/issues/174)) ([#216](https://github.com/Devitek/dual/issues/216)) ([ea2e250](https://github.com/Devitek/dual/commit/ea2e250aa9037cfa8c84e412d058f4857534b82d))

## [1.25.1](https://github.com/Devitek/dual/compare/v1.25.0...v1.25.1) (2026-09-30)


### Bug Fixes

* **deps:** align Expo SDK 57 packages and bump maintenance dependencies ([#209](https://github.com/Devitek/dual/issues/209)) ([1388b92](https://github.com/Devitek/dual/commit/1388b923d0d6d31d9566b5e53550fcaa27e6b302))

## [1.25.0](https://github.com/Devitek/dual/compare/v1.24.0...v1.25.0) (2026-09-22)


### Features

* **onthespot:** a missed call no longer ends the day (catch-up to the cap) ([#201](https://github.com/Devitek/dual/issues/201)) ([f3e82f1](https://github.com/Devitek/dual/commit/f3e82f1ed7fa26254acfe10ba2a7ac4e9aa185a7))
* **onthespot:** dedicated notification channel with signature sound and tuned vibration ([#203](https://github.com/Devitek/dual/issues/203)) ([818e354](https://github.com/Devitek/dual/commit/818e354c685d42213e6ebe5aea702fb4ad01c149)), closes [#200](https://github.com/Devitek/dual/issues/200)

## [1.24.0](https://github.com/Devitek/dual/compare/v1.23.0...v1.24.0) (2026-09-13)


### Features

* **onthespot:** calcul de la streak, annoncée dans la notice de réussite ([#187](https://github.com/Devitek/dual/issues/187)) ([d3ce8db](https://github.com/Devitek/dual/commit/d3ce8dbab837b2b1cc9ba596af8c33d3812ac7c5))
* **onthespot:** capture window with countdown chip, completion and bonus calls ([273c92c](https://github.com/Devitek/dual/commit/273c92c90813e0c16fc2c87f21484de9b8a28c5a))
* **onthespot:** gallery tab with day history, streak, onboarding and durable media ([#188](https://github.com/Devitek/dual/issues/188)) ([227fcec](https://github.com/Devitek/dual/commit/227fcec6aac3104d22075483456f496c63e64c26))
* **onthespot:** scheduling foundation with local inexact notifications ([#185](https://github.com/Devitek/dual/issues/185)) ([2d77511](https://github.com/Devitek/dual/commit/2d7751132a324bd0e51fb3e91cc61e7f7025a4f0))
* **review:** ask for a Play review at the right moment, at most once ([#181](https://github.com/Devitek/dual/issues/181)) ([ad710a9](https://github.com/Devitek/dual/commit/ad710a9d048fa7efd1e66a0eb78dfc29d23e8977))
* **settings:** add a 'Rate TwinLens' shortcut in the more-settings menu ([#184](https://github.com/Devitek/dual/issues/184)) ([46599e8](https://github.com/Devitek/dual/commit/46599e84a83ad8763cef8a3e931742027850b546))

## [1.23.0](https://github.com/Devitek/dual/compare/v1.22.4...v1.23.0) (2026-09-12)


### Features

* **camera:** rotation des contenus de boutons selon l'orientation physique ([#175](https://github.com/Devitek/dual/issues/175)) ([f27e200](https://github.com/Devitek/dual/commit/f27e2007358b431210176930feee800d5c241d74))


### Performance Improvements

* **android:** enable R8 full mode and optimized resource shrinking ([#176](https://github.com/Devitek/dual/issues/176)) ([11e32b5](https://github.com/Devitek/dual/commit/11e32b53099fd2e212b97ee1c9b4a8a9c5c51207))

## [1.22.4](https://github.com/Devitek/dual/compare/v1.22.3...v1.22.4) (2026-09-08)


### Bug Fixes

* **a11y:** screen-reader viewer controls, adjustable zoom, full-row switches, overlay contrast ([#167](https://github.com/Devitek/dual/issues/167)) ([f0085d4](https://github.com/Devitek/dual/commit/f0085d47a34c1dbb0597bb9e5a0fbd89b5263e91))

## [1.22.3](https://github.com/Devitek/dual/compare/v1.22.2...v1.22.3) (2026-09-08)


### Bug Fixes

* **a11y:** labels, roles, states and touch targets from the TalkBack audit ([#164](https://github.com/Devitek/dual/issues/164)) ([fcc6d64](https://github.com/Devitek/dual/commit/fcc6d642fc392f957747b5e85ad9e2ec2a869e7e))

## [1.22.2](https://github.com/Devitek/dual/compare/v1.22.1...v1.22.2) (2026-09-08)


### Bug Fixes

* **gallery:** expo-image pour galerie, visionneuse et miniature ([#155](https://github.com/Devitek/dual/issues/155)) ([b96bac0](https://github.com/Devitek/dual/commit/b96bac048ce857a4a5ff1d959ca5090b0ce2ec7b))

## [1.22.1](https://github.com/Devitek/dual/compare/v1.22.0...v1.22.1) (2026-09-07)


### Bug Fixes

* **camera:** auto-retry failed camera open + rebuild on foreground return ([#141](https://github.com/Devitek/dual/issues/141)) ([dfac04d](https://github.com/Devitek/dual/commit/dfac04d932d1589fde23009a23e7c47a6d1beffd))
* **settings:** schema versioning + v2 migration (stale 1.19 layout state broke 1.22 UI) ([#140](https://github.com/Devitek/dual/issues/140)) ([0382a83](https://github.com/Devitek/dual/commit/0382a83944c06f3dd86f4cc8f89129cce1643e56))
* **widget:** deep-link mode no longer overwritten by persisted-settings restore ([#138](https://github.com/Devitek/dual/issues/138)) ([1dec414](https://github.com/Devitek/dual/commit/1dec414f4cd4b9342a2fa706bbbc84d8d394d9c4))

## [1.22.0](https://github.com/Devitek/dual/compare/v1.21.0...v1.22.0) (2026-09-07)


### Features

* **android:** enable R8 minification and ship the mapping to Play & releases ([#132](https://github.com/Devitek/dual/issues/132)) ([31a7397](https://github.com/Devitek/dual/commit/31a73978681edd7bbeb5c09914bf4d324facde45))
* **diagnostics:** local, never-transmitted crash journal (ADR 0007) ([#134](https://github.com/Devitek/dual/issues/134)) ([ab2c925](https://github.com/Devitek/dual/commit/ab2c9257b502cd89e7d54b4e9ce25c28b16eaac8))

## [1.21.0](https://github.com/Devitek/dual/compare/v1.20.0...v1.21.0) (2026-09-07)


### Features

* settings redesign, gallery viewer & camera UX polish ([#116](https://github.com/Devitek/dual/issues/116)) ([6dcefbe](https://github.com/Devitek/dual/commit/6dcefbe1274d1dcc982d1d4ccacc62feec0f8947))

## [1.20.0](https://github.com/Devitek/dual/compare/v1.19.1...v1.20.0) (2026-09-07)


### Features

* **sequential:** dual-photo fallback on devices without concurrent cameras ([#113](https://github.com/Devitek/dual/issues/113)) ([27721e9](https://github.com/Devitek/dual/commit/27721e92c0273703b04fe839f57158271ac56f9d))
* **unsupported:** device diagnostics + copy in single-camera banner ([#111](https://github.com/Devitek/dual/issues/111)) ([883bb1b](https://github.com/Devitek/dual/commit/883bb1b934845fc05f1de83ba4ffbe89391a72b9))

## [1.19.1](https://github.com/Devitek/dual/compare/v1.19.0...v1.19.1) (2026-08-09)


### Miscellaneous Chores

* release 1.19.1 (ship Expo SDK 57 patch alignment) ([d88fc59](https://github.com/Devitek/dual/commit/d88fc5992f427604a02d608a988ec1eda59cee3b))

## [1.19.0](https://github.com/Devitek/dual/compare/v1.18.2...v1.19.0) (2026-08-09)


### Features

* **android:** home-screen widget (Photo/Video/Boomerang) + rename scheme to twinlens ([#90](https://github.com/Devitek/dual/issues/90)) ([cf19420](https://github.com/Devitek/dual/commit/cf19420cfba41ef33b3497e42985b159291a6d82))
* **android:** quick-capture Quick Settings tile ([#86](https://github.com/Devitek/dual/issues/86)) ([164ffa6](https://github.com/Devitek/dual/commit/164ffa630d6079a94de8889181b61b3cb09a828e))
* **boomerang:** hold-to-record with progress ring + fix stuck progress ([#87](https://github.com/Devitek/dual/issues/87)) ([fa0d436](https://github.com/Devitek/dual/commit/fa0d436970c2be348b9fed47121819b555d08c25))
* **camera:** option to hide the second camera preview (surprise mode) ([e817b7a](https://github.com/Devitek/dual/commit/e817b7ace7453f51b838b2014d48c1b74e5ed1f4))
* **camera:** volume-key shutter/zoom + camera button ([08cfd60](https://github.com/Devitek/dual/commit/08cfd60fcee52c4ca7dad06f7187733dec2d55e0))
* **camera:** volume-key shutter/zoom + physical camera button ([898b354](https://github.com/Devitek/dual/commit/898b354a74293d8d47074f8a774665edf3399c65))
* **capture:** add a toggle to disable the shutter sound ([2bf3368](https://github.com/Devitek/dual/commit/2bf3368616f1639033555b2d3aa57233ffd8efeb))
* **capture:** AE/AF lock ([#74](https://github.com/Devitek/dual/issues/74)) ([f07dd32](https://github.com/Devitek/dual/commit/f07dd32d7581f26236dc0b0d0d2f0841796d0004))
* **capture:** anti-blur hold-still overlay, capture speed and self-timer ([bb344f9](https://github.com/Devitek/dual/commit/bb344f96a432428f80aa433f4d9effb7a3976727))
* **capture:** anti-blur hold-still, capture speed & self-timer ([587e67a](https://github.com/Devitek/dual/commit/587e67a2cca945af69caaf331d3c620a37a7a6f0))
* **capture:** burst mode (×3 / ×5 / ×10) ([#66](https://github.com/Devitek/dual/issues/66)) ([f52a403](https://github.com/Devitek/dual/commit/f52a4031f04903f021f66b1fee2fa563dd8868b0))
* **capture:** draggable/resizable PiP inset, 1-tap share, opt-in watermark ([90e81c5](https://github.com/Devitek/dual/commit/90e81c5754562f95262f5a0d9ba3120dee861c8d))
* **capture:** dual boomerang mode ([#72](https://github.com/Devitek/dual/issues/72)) ([f690e6c](https://github.com/Devitek/dual/commit/f690e6cbd689566d9c6c5c3a274d75966d10d416))
* **capture:** export boomerang as animated GIF ([#75](https://github.com/Devitek/dual/issues/75)) ([633cb86](https://github.com/Devitek/dual/commit/633cb8673dc7f412e74073d700ec22b57423a257))
* **capture:** freeform PiP inset + 1-tap share + opt-in watermark ([a81517c](https://github.com/Devitek/dual/commit/a81517cb93e7c238b590380d81923ccf971fdcf1))
* **capture:** long-press to drag the PiP thumbnail ([435ff7d](https://github.com/Devitek/dual/commit/435ff7da917176acd58ef2e4e4bf3b7a662ea86a))
* **capture:** manual exposure compensation (EV) ([#70](https://github.com/Devitek/dual/issues/70)) ([05e92c7](https://github.com/Devitek/dual/commit/05e92c76b0c0ac4201133501bf0557120a9f1098))
* **capture:** mirror front camera toggle ([#83](https://github.com/Devitek/dual/issues/83)) ([0592665](https://github.com/Devitek/dual/commit/05926659cf38860418114e10e4f11e664894e152))
* **capture:** native photo layouts, freeform inset & watermark (Lot 4a) ([4bc3050](https://github.com/Devitek/dual/commit/4bc3050cef93b85bd49d897a4ebf771f0cba76c3))
* **capture:** native photo layouts, freeform inset & watermark (Lot 4a) ([6c5a315](https://github.com/Devitek/dual/commit/6c5a315f0cb0b48e6f54a62db51522944d9439a4))
* **capture:** native video layouts (side-by-side / stacked) + freeform inset (4b) ([792ce52](https://github.com/Devitek/dual/commit/792ce52fd9f268d89018a1a3eaca08228729c6cc))
* **capture:** native video layouts (side-by-side / stacked) + freeform inset (Lot 4b) ([fc10c86](https://github.com/Devitek/dual/commit/fc10c8669dad2154fa1d4955e51f9a052404c9f1))
* **capture:** opt-in photo geotagging (on-device GPS EXIF) ([6a28d0f](https://github.com/Devitek/dual/commit/6a28d0f3f88eb5908e84df804af000576da80593))
* **capture:** opt-in photo geotagging (on-device GPS EXIF) ([c27291f](https://github.com/Devitek/dual/commit/c27291f83d567124de5e39e7926032040a13603a))
* **capture:** output photo ratio for the pip layout (1:1 / 9:16) ([#68](https://github.com/Devitek/dual/issues/68)) ([183c195](https://github.com/Devitek/dual/commit/183c195cdd93f3464fbff6d7403b1a6aaed08b17))
* **capture:** per-lens zoom presets (ultra-wide + tele) ([#71](https://github.com/Devitek/dual/issues/71)) ([92a0436](https://github.com/Devitek/dual/commit/92a043614f58fa6d95d55cbb66bcd56031441436))
* **capture:** require long-press to drag the PiP thumbnail ([ecb3441](https://github.com/Devitek/dual/commit/ecb3441cfcf1ed4a1e20d504916a8a4956f5f30b))
* **capture:** rule-of-thirds grid and horizon level guides ([#64](https://github.com/Devitek/dual/issues/64)) ([1d6567e](https://github.com/Devitek/dual/commit/1d6567efe59a768db244cb0d62226f06b7987b6e))
* **capture:** side-by-side & top-bottom layouts (photo) ([73640ea](https://github.com/Devitek/dual/commit/73640ea2bbbf74784ab36bf4218f7d46c2d6e5a2))
* **capture:** side-by-side & top-bottom layouts for photos ([a563cc1](https://github.com/Devitek/dual/commit/a563cc144c90586cdda37c32d7e2cc36952e76df))
* **capture:** toggle to disable the shutter sound ([c5d5e5f](https://github.com/Devitek/dual/commit/c5d5e5f475d8212d045dec98ef0893e312d39c63))
* **capture:** video watermark (GL text overlay) — Lot 4b-2 ([987163c](https://github.com/Devitek/dual/commit/987163c379b9d19d3097b1677fe4fb43a9693573))
* **capture:** video watermark via GL text overlay (Lot 4b-2) ([6161d1e](https://github.com/Devitek/dual/commit/6161d1ebd0006d89670c548f5b5d85a020174b37))
* **i18n:** device-language localization (en, fr, es, de, pt, it) ([be8380c](https://github.com/Devitek/dual/commit/be8380ca2e0b92e2da55ed847305d78b37453181))
* rebrand to TwinLens and set package fr.devitek.twinlens ([a33a783](https://github.com/Devitek/dual/commit/a33a783b0042ab06b2b719527ad72e868ca880a9))
* redesign camera UI and add Material You dynamic theming ([2af0706](https://github.com/Devitek/dual/commit/2af07065b104ec0c077507120679f0ef02f73f06))
* **settings:** draggable bottom sheet + fix rounded corners ([758ed5d](https://github.com/Devitek/dual/commit/758ed5d3842143550ce9e9d0b8b0a9549a98b229))
* **settings:** draggable bottom sheet + fix rounded-corner rendering ([c50333f](https://github.com/Devitek/dual/commit/c50333f40f237d96d3d4243713c54210dc290419))
* **share:** direct share to Instagram & TikTok ([#85](https://github.com/Devitek/dual/issues/85)) ([6bbd535](https://github.com/Devitek/dual/commit/6bbd535809af728c4314d6e5f1d88fab27fbd431))
* **store-metadata:** push listing via raw Play API (bypass fastlane supply quirks) ([0b7093a](https://github.com/Devitek/dual/commit/0b7093af4fa8964bb3b6f4c5fbc6badb6ecb189d))
* **ui:** onboarding & what's-new sheet ([#67](https://github.com/Devitek/dual/issues/67)) ([0b8b400](https://github.com/Devitek/dual/commit/0b8b4000f0833d1250f4ad5dc225b5cb7d0307cf))
* **update:** non-intrusive in-app update prompt (Play In-App Updates) ([8ca2eb2](https://github.com/Devitek/dual/commit/8ca2eb27c09fcfa7dd1b834ca802e2a3b266449e))
* **update:** non-intrusive in-app update prompt (Play In-App Updates) ([c183c0d](https://github.com/Devitek/dual/commit/c183c0d244b3f6944ce5c4a64dbfb510e5943040))
* **video:** 30/60 fps control ([#69](https://github.com/Devitek/dual/issues/69)) ([1990f6c](https://github.com/Devitek/dual/commit/1990f6c72a2f921a8b5a3932ddb8aaf3e2d9d657))
* **video:** output ratio for pip videos (1:1 / 9:16) ([#73](https://github.com/Devitek/dual/issues/73)) ([246509e](https://github.com/Devitek/dual/commit/246509ed88f70bcd9466aaf6139e87a5ad035010))
* VisionCamera v5 multi-cam + Material 3 + composition PiP on-device ([1ddea6b](https://github.com/Devitek/dual/commit/1ddea6b875a9dd5cec63e33926e3da3e44266940))
* **zoom:** magnetic zoom slider (log scale + snap) ([#89](https://github.com/Devitek/dual/issues/89)) ([c2351e4](https://github.com/Devitek/dual/commit/c2351e41124d7872198ecbcad5610af993d0cf44))
* **zoom:** redesign zoom control (animated collapsed pill &lt;-&gt; ruler) ([#94](https://github.com/Devitek/dual/issues/94)) ([209df24](https://github.com/Devitek/dual/commit/209df24fad8470d7ae5a50f5c1b389a03db2111b))
* **zoom:** scrolling ruler (Pixel-style, option B) ([#97](https://github.com/Devitek/dual/issues/97)) ([9f23b82](https://github.com/Devitek/dual/commit/9f23b825cd965293f6a55652b02bb6b7e8c94d71))


### Bug Fixes

* **android:** drop unused READ_MEDIA/ACCESS_MEDIA_LOCATION perms (write-only media) ([a642fe7](https://github.com/Devitek/dual/commit/a642fe7656e1f5f26ecefccc08907feac3b2eb28))
* **android:** remove ACTIVITY_RECOGNITION permission (Play health block) ([#80](https://github.com/Devitek/dual/issues/80)) ([8ed33b3](https://github.com/Devitek/dual/commit/8ed33b30b62a0914d8c010cadb705be330a327db))
* boomerang rebuild + zoom lag + friendly share name + widget thumbnail ([#99](https://github.com/Devitek/dual/issues/99)) ([e5db716](https://github.com/Devitek/dual/commit/e5db71621b61af0493ed36e3cc273b4e965ac3e6))
* **capture:** add watermark props to SettingsSheet (missed in prior commit) ([071c8df](https://github.com/Devitek/dual/commit/071c8df1d79f85414f3ac518c850e51f6671a953))
* **capture:** boomerang ring alignment, hide progress pill, contextual save messages ([#92](https://github.com/Devitek/dual/issues/92)) ([c3f0814](https://github.com/Devitek/dual/commit/c3f0814ce910c56925b1db9a361f48560ce9aa20))
* **ci:** set Android versionCode in app.json before prebuild ([195c15c](https://github.com/Devitek/dual/commit/195c15c4e3ccc511909ee81b5f86be915cb983b5))
* **deps:** release accumulated dependency updates ([cfc1ee4](https://github.com/Devitek/dual/commit/cfc1ee47a60cb15eea4e0bccf7cf8c12dc58907e))
* **deps:** release accumulated dependency updates (v1.6.1) ([37f1d59](https://github.com/Devitek/dual/commit/37f1d59f31d04e133310880ed0c442c1534fc420))
* **permissions:** sequential requests and always-available settings link ([a66bb09](https://github.com/Devitek/dual/commit/a66bb096f1b9d6752965dc00b23a7a8983444acc))
* **release:** don't send Play edit for review on internal upload ([#77](https://github.com/Devitek/dual/issues/77)) ([6611773](https://github.com/Devitek/dual/commit/6611773e98d2db6e86baaaedff96f6d1332c517e))
* **settings:** drive sheet drag on JS thread (fix crash) ([0f6df3b](https://github.com/Devitek/dual/commit/0f6df3b654a7f7fa0cd5a89cc8c1832e0d562c5c))
* **settings:** drive sheet drag on the JS thread (fix PanGestureHandler crash) ([4a931f5](https://github.com/Devitek/dual/commit/4a931f53a8651180cfc758ac14b4a0b694346b28))
* **settings:** persist all user settings (centralized store) ([3325d08](https://github.com/Devitek/dual/commit/3325d08c9bda6a810bee37e14479cc2b51040123))
* **settings:** persist all user settings (centralized store) ([15732ff](https://github.com/Devitek/dual/commit/15732ff9c15c09d1c241ed1055558b0a72087655))
* **store-metadata:** drop changelog dirs from CI copy before supply ([b1a19fd](https://github.com/Devitek/dual/commit/b1a19fdb61da97b2578f9766054fc0cdc257d7c7))
* **store-metadata:** skip changelogs in metadata lane (they belong to a release) ([0606786](https://github.com/Devitek/dual/commit/060678684d572e23f7730387e14b2356524f1124))
* **ui:** respect bottom safe-area inset (3-button nav overlap) ([186eb1e](https://github.com/Devitek/dual/commit/186eb1e9f8444ada9215dd9ce784bf641907962a))
* **ui:** respect bottom safe-area inset (3-button navigation overlap) ([5968232](https://github.com/Devitek/dual/commit/5968232aa446a123ec668ac15175f57abc8bf93e))
* zoom drag tracking, share on content:// URIs, widget preview ([#95](https://github.com/Devitek/dual/issues/95)) ([d7d5a97](https://github.com/Devitek/dual/commit/d7d5a97676b7628b6b639cf49b073ad51c739864))

## [1.18.2](https://github.com/Devitek/dual/compare/v1.18.1...v1.18.2) (2026-07-29)


### Bug Fixes

* boomerang rebuild + zoom lag + friendly share name + widget thumbnail ([#99](https://github.com/Devitek/dual/issues/99)) ([e5db716](https://github.com/Devitek/dual/commit/e5db71621b61af0493ed36e3cc273b4e965ac3e6))

## [1.18.1](https://github.com/Devitek/dual/compare/v1.18.0...v1.18.1) (2026-07-29)


### Bug Fixes

* zoom drag tracking, share on content:// URIs, widget preview ([#95](https://github.com/Devitek/dual/issues/95)) ([d7d5a97](https://github.com/Devitek/dual/commit/d7d5a97676b7628b6b639cf49b073ad51c739864))

## [1.18.0](https://github.com/Devitek/dual/compare/v1.17.0...v1.18.0) (2026-07-28)


### Features

* **zoom:** redesign zoom control (animated collapsed pill &lt;-&gt; ruler) ([#94](https://github.com/Devitek/dual/issues/94)) ([209df24](https://github.com/Devitek/dual/commit/209df24fad8470d7ae5a50f5c1b389a03db2111b))


### Bug Fixes

* **capture:** boomerang ring alignment, hide progress pill, contextual save messages ([#92](https://github.com/Devitek/dual/issues/92)) ([c3f0814](https://github.com/Devitek/dual/commit/c3f0814ce910c56925b1db9a361f48560ce9aa20))

## [1.17.0](https://github.com/Devitek/dual/compare/v1.16.0...v1.17.0) (2026-07-28)


### Features

* **android:** home-screen widget (Photo/Video/Boomerang) + rename scheme to twinlens ([#90](https://github.com/Devitek/dual/issues/90)) ([cf19420](https://github.com/Devitek/dual/commit/cf19420cfba41ef33b3497e42985b159291a6d82))
* **boomerang:** hold-to-record with progress ring + fix stuck progress ([#87](https://github.com/Devitek/dual/issues/87)) ([fa0d436](https://github.com/Devitek/dual/commit/fa0d436970c2be348b9fed47121819b555d08c25))
* **zoom:** magnetic zoom slider (log scale + snap) ([#89](https://github.com/Devitek/dual/issues/89)) ([c2351e4](https://github.com/Devitek/dual/commit/c2351e41124d7872198ecbcad5610af993d0cf44))

## [1.16.0](https://github.com/Devitek/dual/compare/v1.15.1...v1.16.0) (2026-07-28)


### Features

* **android:** quick-capture Quick Settings tile ([#86](https://github.com/Devitek/dual/issues/86)) ([164ffa6](https://github.com/Devitek/dual/commit/164ffa630d6079a94de8889181b61b3cb09a828e))
* **capture:** mirror front camera toggle ([#83](https://github.com/Devitek/dual/issues/83)) ([0592665](https://github.com/Devitek/dual/commit/05926659cf38860418114e10e4f11e664894e152))
* **share:** direct share to Instagram & TikTok ([#85](https://github.com/Devitek/dual/issues/85)) ([6bbd535](https://github.com/Devitek/dual/commit/6bbd535809af728c4314d6e5f1d88fab27fbd431))

## [1.15.1](https://github.com/Devitek/dual/compare/v1.15.0...v1.15.1) (2026-07-26)


### Bug Fixes

* **android:** remove ACTIVITY_RECOGNITION permission (Play health block) ([#80](https://github.com/Devitek/dual/issues/80)) ([8ed33b3](https://github.com/Devitek/dual/commit/8ed33b30b62a0914d8c010cadb705be330a327db))
* **release:** don't send Play edit for review on internal upload ([#77](https://github.com/Devitek/dual/issues/77)) ([6611773](https://github.com/Devitek/dual/commit/6611773e98d2db6e86baaaedff96f6d1332c517e))

## [1.15.0](https://github.com/Devitek/dual/compare/v1.14.0...v1.15.0) (2026-07-26)


### Features

* **capture:** AE/AF lock ([#74](https://github.com/Devitek/dual/issues/74)) ([f07dd32](https://github.com/Devitek/dual/commit/f07dd32d7581f26236dc0b0d0d2f0841796d0004))
* **capture:** burst mode (×3 / ×5 / ×10) ([#66](https://github.com/Devitek/dual/issues/66)) ([f52a403](https://github.com/Devitek/dual/commit/f52a4031f04903f021f66b1fee2fa563dd8868b0))
* **capture:** dual boomerang mode ([#72](https://github.com/Devitek/dual/issues/72)) ([f690e6c](https://github.com/Devitek/dual/commit/f690e6cbd689566d9c6c5c3a274d75966d10d416))
* **capture:** export boomerang as animated GIF ([#75](https://github.com/Devitek/dual/issues/75)) ([633cb86](https://github.com/Devitek/dual/commit/633cb8673dc7f412e74073d700ec22b57423a257))
* **capture:** manual exposure compensation (EV) ([#70](https://github.com/Devitek/dual/issues/70)) ([05e92c7](https://github.com/Devitek/dual/commit/05e92c76b0c0ac4201133501bf0557120a9f1098))
* **capture:** output photo ratio for the pip layout (1:1 / 9:16) ([#68](https://github.com/Devitek/dual/issues/68)) ([183c195](https://github.com/Devitek/dual/commit/183c195cdd93f3464fbff6d7403b1a6aaed08b17))
* **capture:** per-lens zoom presets (ultra-wide + tele) ([#71](https://github.com/Devitek/dual/issues/71)) ([92a0436](https://github.com/Devitek/dual/commit/92a043614f58fa6d95d55cbb66bcd56031441436))
* **capture:** rule-of-thirds grid and horizon level guides ([#64](https://github.com/Devitek/dual/issues/64)) ([1d6567e](https://github.com/Devitek/dual/commit/1d6567efe59a768db244cb0d62226f06b7987b6e))
* **ui:** onboarding & what's-new sheet ([#67](https://github.com/Devitek/dual/issues/67)) ([0b8b400](https://github.com/Devitek/dual/commit/0b8b4000f0833d1250f4ad5dc225b5cb7d0307cf))
* **video:** 30/60 fps control ([#69](https://github.com/Devitek/dual/issues/69)) ([1990f6c](https://github.com/Devitek/dual/commit/1990f6c72a2f921a8b5a3932ddb8aaf3e2d9d657))
* **video:** output ratio for pip videos (1:1 / 9:16) ([#73](https://github.com/Devitek/dual/issues/73)) ([246509e](https://github.com/Devitek/dual/commit/246509ed88f70bcd9466aaf6139e87a5ad035010))

## [1.14.0](https://github.com/Devitek/dual/compare/v1.13.0...v1.14.0) (2026-07-26)


### Features

* **capture:** video watermark (GL text overlay) — Lot 4b-2 ([987163c](https://github.com/Devitek/dual/commit/987163c379b9d19d3097b1677fe4fb43a9693573))
* **capture:** video watermark via GL text overlay (Lot 4b-2) ([6161d1e](https://github.com/Devitek/dual/commit/6161d1ebd0006d89670c548f5b5d85a020174b37))

## [1.13.0](https://github.com/Devitek/dual/compare/v1.12.0...v1.13.0) (2026-07-26)


### Features

* **capture:** native video layouts (side-by-side / stacked) + freeform inset (4b) ([792ce52](https://github.com/Devitek/dual/commit/792ce52fd9f268d89018a1a3eaca08228729c6cc))
* **capture:** native video layouts (side-by-side / stacked) + freeform inset (Lot 4b) ([fc10c86](https://github.com/Devitek/dual/commit/fc10c8669dad2154fa1d4955e51f9a052404c9f1))

## [1.12.0](https://github.com/Devitek/dual/compare/v1.11.0...v1.12.0) (2026-07-26)


### Features

* **capture:** long-press to drag the PiP thumbnail ([435ff7d](https://github.com/Devitek/dual/commit/435ff7da917176acd58ef2e4e4bf3b7a662ea86a))
* **capture:** require long-press to drag the PiP thumbnail ([ecb3441](https://github.com/Devitek/dual/commit/ecb3441cfcf1ed4a1e20d504916a8a4956f5f30b))

## [1.11.0](https://github.com/Devitek/dual/compare/v1.10.1...v1.11.0) (2026-07-26)


### Features

* **capture:** native photo layouts, freeform inset & watermark (Lot 4a) ([4bc3050](https://github.com/Devitek/dual/commit/4bc3050cef93b85bd49d897a4ebf771f0cba76c3))
* **capture:** native photo layouts, freeform inset & watermark (Lot 4a) ([6c5a315](https://github.com/Devitek/dual/commit/6c5a315f0cb0b48e6f54a62db51522944d9439a4))

## [1.10.1](https://github.com/Devitek/dual/compare/v1.10.0...v1.10.1) (2026-07-24)


### Bug Fixes

* **settings:** persist all user settings (centralized store) ([3325d08](https://github.com/Devitek/dual/commit/3325d08c9bda6a810bee37e14479cc2b51040123))
* **settings:** persist all user settings (centralized store) ([15732ff](https://github.com/Devitek/dual/commit/15732ff9c15c09d1c241ed1055558b0a72087655))

## [1.10.0](https://github.com/Devitek/dual/compare/v1.9.0...v1.10.0) (2026-07-24)


### Features

* **capture:** draggable/resizable PiP inset, 1-tap share, opt-in watermark ([90e81c5](https://github.com/Devitek/dual/commit/90e81c5754562f95262f5a0d9ba3120dee861c8d))
* **capture:** freeform PiP inset + 1-tap share + opt-in watermark ([a81517c](https://github.com/Devitek/dual/commit/a81517cb93e7c238b590380d81923ccf971fdcf1))


### Bug Fixes

* **capture:** add watermark props to SettingsSheet (missed in prior commit) ([071c8df](https://github.com/Devitek/dual/commit/071c8df1d79f85414f3ac518c850e51f6671a953))

## [1.9.0](https://github.com/Devitek/dual/compare/v1.8.0...v1.9.0) (2026-07-24)


### Features

* **capture:** opt-in photo geotagging (on-device GPS EXIF) ([6a28d0f](https://github.com/Devitek/dual/commit/6a28d0f3f88eb5908e84df804af000576da80593))
* **capture:** opt-in photo geotagging (on-device GPS EXIF) ([c27291f](https://github.com/Devitek/dual/commit/c27291f83d567124de5e39e7926032040a13603a))

## [1.8.0](https://github.com/Devitek/dual/compare/v1.7.0...v1.8.0) (2026-07-24)


### Features

* **capture:** add a toggle to disable the shutter sound ([2bf3368](https://github.com/Devitek/dual/commit/2bf3368616f1639033555b2d3aa57233ffd8efeb))
* **capture:** side-by-side & top-bottom layouts (photo) ([73640ea](https://github.com/Devitek/dual/commit/73640ea2bbbf74784ab36bf4218f7d46c2d6e5a2))
* **capture:** side-by-side & top-bottom layouts for photos ([a563cc1](https://github.com/Devitek/dual/commit/a563cc144c90586cdda37c32d7e2cc36952e76df))
* **capture:** toggle to disable the shutter sound ([c5d5e5f](https://github.com/Devitek/dual/commit/c5d5e5f475d8212d045dec98ef0893e312d39c63))

## [1.7.0](https://github.com/Devitek/dual/compare/v1.6.1...v1.7.0) (2026-07-24)


### Features

* **capture:** anti-blur hold-still overlay, capture speed and self-timer ([bb344f9](https://github.com/Devitek/dual/commit/bb344f96a432428f80aa433f4d9effb7a3976727))
* **capture:** anti-blur hold-still, capture speed & self-timer ([587e67a](https://github.com/Devitek/dual/commit/587e67a2cca945af69caaf331d3c620a37a7a6f0))

## [1.6.1](https://github.com/Devitek/dual/compare/v1.6.0...v1.6.1) (2026-07-21)


### Bug Fixes

* **deps:** release accumulated dependency updates ([cfc1ee4](https://github.com/Devitek/dual/commit/cfc1ee47a60cb15eea4e0bccf7cf8c12dc58907e))
* **deps:** release accumulated dependency updates (v1.6.1) ([37f1d59](https://github.com/Devitek/dual/commit/37f1d59f31d04e133310880ed0c442c1534fc420))

## [1.6.0](https://github.com/Devitek/dual/compare/v1.5.0...v1.6.0) (2026-07-13)


### Features

* **camera:** volume-key shutter/zoom + camera button ([08cfd60](https://github.com/Devitek/dual/commit/08cfd60fcee52c4ca7dad06f7187733dec2d55e0))
* **camera:** volume-key shutter/zoom + physical camera button ([898b354](https://github.com/Devitek/dual/commit/898b354a74293d8d47074f8a774665edf3399c65))

## [1.5.0](https://github.com/Devitek/dual/compare/v1.4.0...v1.5.0) (2026-07-10)


### Features

* **update:** non-intrusive in-app update prompt (Play In-App Updates) ([8ca2eb2](https://github.com/Devitek/dual/commit/8ca2eb27c09fcfa7dd1b834ca802e2a3b266449e))
* **update:** non-intrusive in-app update prompt (Play In-App Updates) ([c183c0d](https://github.com/Devitek/dual/commit/c183c0d244b3f6944ce5c4a64dbfb510e5943040))

## [1.4.0](https://github.com/Devitek/dual/compare/v1.3.0...v1.4.0) (2026-07-10)


### Features

* **settings:** draggable bottom sheet + fix rounded corners ([758ed5d](https://github.com/Devitek/dual/commit/758ed5d3842143550ce9e9d0b8b0a9549a98b229))
* **settings:** draggable bottom sheet + fix rounded-corner rendering ([c50333f](https://github.com/Devitek/dual/commit/c50333f40f237d96d3d4243713c54210dc290419))


### Bug Fixes

* **ci:** set Android versionCode in app.json before prebuild ([195c15c](https://github.com/Devitek/dual/commit/195c15c4e3ccc511909ee81b5f86be915cb983b5))
* **settings:** drive sheet drag on JS thread (fix crash) ([0f6df3b](https://github.com/Devitek/dual/commit/0f6df3b654a7f7fa0cd5a89cc8c1832e0d562c5c))
* **settings:** drive sheet drag on the JS thread (fix PanGestureHandler crash) ([4a931f5](https://github.com/Devitek/dual/commit/4a931f53a8651180cfc758ac14b4a0b694346b28))
* **ui:** respect bottom safe-area inset (3-button nav overlap) ([186eb1e](https://github.com/Devitek/dual/commit/186eb1e9f8444ada9215dd9ce784bf641907962a))
* **ui:** respect bottom safe-area inset (3-button navigation overlap) ([5968232](https://github.com/Devitek/dual/commit/5968232aa446a123ec668ac15175f57abc8bf93e))

## [1.3.0](https://github.com/Devitek/dual/compare/v1.2.0...v1.3.0) (2026-07-09)


### Features

* **store-metadata:** push listing via raw Play API (bypass fastlane supply quirks) ([0b7093a](https://github.com/Devitek/dual/commit/0b7093af4fa8964bb3b6f4c5fbc6badb6ecb189d))


### Bug Fixes

* **store-metadata:** drop changelog dirs from CI copy before supply ([b1a19fd](https://github.com/Devitek/dual/commit/b1a19fdb61da97b2578f9766054fc0cdc257d7c7))
* **store-metadata:** skip changelogs in metadata lane (they belong to a release) ([0606786](https://github.com/Devitek/dual/commit/060678684d572e23f7730387e14b2356524f1124))

## [1.2.0](https://github.com/Devitek/dual/compare/v1.1.0...v1.2.0) (2026-07-08)


### Features

* **camera:** option to hide the second camera preview (surprise mode) ([e817b7a](https://github.com/Devitek/dual/commit/e817b7ace7453f51b838b2014d48c1b74e5ed1f4))

## [1.1.0](https://github.com/Devitek/dual/compare/v1.0.0...v1.1.0) (2026-07-08)


### Features

* **i18n:** device-language localization (en, fr, es, de, pt, it) ([be8380c](https://github.com/Devitek/dual/commit/be8380ca2e0b92e2da55ed847305d78b37453181))
* rebrand to TwinLens and set package fr.devitek.twinlens ([a33a783](https://github.com/Devitek/dual/commit/a33a783b0042ab06b2b719527ad72e868ca880a9))
* redesign camera UI and add Material You dynamic theming ([2af0706](https://github.com/Devitek/dual/commit/2af07065b104ec0c077507120679f0ef02f73f06))
* VisionCamera v5 multi-cam + Material 3 + composition PiP on-device ([1ddea6b](https://github.com/Devitek/dual/commit/1ddea6b875a9dd5cec63e33926e3da3e44266940))


### Bug Fixes

* **permissions:** sequential requests and always-available settings link ([a66bb09](https://github.com/Devitek/dual/commit/a66bb096f1b9d6752965dc00b23a7a8983444acc))
