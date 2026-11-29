# Third-party notices

This inventory covers the published [MCSquad Launcher 1.1.11 Windows x64 installer](https://github.com/wally720/MCSquad/releases/tag/v1.1.11). Its payload was extracted without running the installer. The inventory also identifies resources shared by the platform configurations; the macOS DMGs and Linux AppImage were not extracted. It is not a clearance to redistribute every item.

## Binaries and bundled resources

| Component | Attribution and evidence | Status |
| --- | --- | --- |
| Electron runtime and Chromium | Electron contributors and GitHub Inc.; the Windows payload includes `LICENSE.electron.txt` (MIT) and `LICENSES.chromium.html` (component-specific notices). See [Electron 45.5.0](https://releases.electronjs.org/release/v45.5.0), the version pinned in source. | Preserve both notice files. The Chromium notice file is the authoritative constituent inventory for that payload, not a blanket MIT license. Any native binary not covered by those notices needs separate provenance review. |
| NSIS installer and uninstaller | Windows packaging is configured for NSIS via electron-builder. See [NSIS licensing](https://nsis.sourceforge.io/License). | Exact stub/plugin versions and notices are not established by the application archive. Confirm them before signing. Do not treat build tools as shipped npm dependencies. |
| PackXZExtract 1.2.0 | Daniel Scalzi, [PackXZExtract](https://github.com/dscalzi/PackXZExtract). The embedded Maven POM identifies version 1.2.0; the shipped JAR matches the tracked JAR (SHA-256 `A847432BDF7DA12571BBD5BDA3B11CA3664675D1FF9BAAD5ABD59B2D0689FA93`). | No explicit license was found in the standalone source repository or embedded POM. Confirm grant and eligibility before redistribution or submission. Do not assume the launcher MIT notice covers the JAR. |
| XZ for Java 1.9 | Tukaani Project. The embedded POM declares `org.tukaani:xz:1.9`, and `org/tukaani/xz` classes are present. [Upstream describes 1.9 as public domain](https://tukaani.org/xz/java.html#licensing). | Record the dedication and ask SignPath how it treats this bundled dependency under its approved-license requirement. |
| Avenir and Ringbearer fonts | Packaged files under `app/assets/fonts`; includes Avenir TTF variants and `ringbearer.ttf`. | No verified OSS grant for these files. Avenir is a commercially distributed font family; do not infer redistribution or signing eligibility from its presence in upstream. Verify each grant or seek authorization for a packaging change. |
| App artwork and audio | The installer contains app artwork and `app/assets/audio/intro-tormenta-arcade.wav`. | Confirm the origin and redistribution terms of the shipped artwork and audio, including assets inherited from Helios. Do not apply an MIT claim to unverified assets. |

## npm packages actually present in the Windows app archive

The list below uses the `package.json` metadata read from `resources/app.asar`, including nested versions. The associated notices generally live in the individual package directories inside that archive; retain their license and copyright texts. This manifest is not a substitute for the license texts.

- [helios-distribution-types](https://github.com/dscalzi/helios-distribution-types) declares `UNLICENSED` and exports runtime values used by the launcher. An explicit OSI-approved grant for the shipped version was not found. This is an admission blocker under the currently documented licensing state.
- [helios-core](https://github.com/dscalzi/helios-core) is LGPL-3.0-only. Preserve the shipped license and verify that the exact corresponding source and applicable downstream obligations are addressed before seeking approval.
- The installed archive contains `@so-ric/colorspace@1.1.6`, while the lockfile records `1.1.7`. The top-level packaged `color-convert` and `color-name` versions (3.1.3 and 2.1.0) also differ from the same paths in the lockfile (2.0.1 and 1.1.4); package placement can change when packaging. The Windows payload list below describes the published asset, not a guarantee that the current branch produces an identical package.
- Electron's binary runtime is listed separately above. ESLint, its plugins and electron-builder are development/build tools; they do not appear as npm packages in the inspected archive. Build-generated installer code is a separate review item.
- Minecraft, Java runtimes and server-specific files fetched after installation are not part of this installer inventory. No modpack or downloaded-content license audit was performed.

### Apache-2.0

`b4a@1.7.3`, `bare-events@2.8.2`, `bare-fs@4.5.2`, `bare-os@3.6.2`, `bare-path@3.0.0`, `bare-stream@2.7.0`, `bare-url@2.3.2`, `ejs@7.0.2`, `events-universal@1.0.1`, `text-decoder@1.2.3`.

### BSD-2-Clause

`http-cache-semantics@4.2.0`, `webidl-conversions@3.0.1`, `winreg@1.2.5`.

### BlueOak-1.0.0

`sax@1.6.1`.

### ISC

`fastq@1.20.1`, `graceful-fs@4.2.11`, `inherits@2.0.4`, `once@1.4.0`, `semver@7.7.4`, `semver@7.8.6`, `wrappy@1.0.2`.

### LGPL-3.0-only

`helios-core@2.3.0`.

### MIT

`@colors/colors@1.6.0`, `@dabh/diagnostics@2.0.8`, `@electron/remote@2.1.4`, `@sindresorhus/is@4.6.0`, `@so-ric/colorspace@1.1.6`, `@szmarczak/http-timer@4.0.6`, `@types/cacheable-request@6.0.3`, `@types/http-cache-semantics@4.0.4`, `@types/keyv@3.1.4`, `@types/node@24.19.4`, `@types/responselike@1.0.3`, `@types/stats.js@0.17.4`, `@types/three@0.156.0`, `@types/triple-beam@1.3.5`, `@types/webxr@0.5.24`, `adm-zip@0.6.1`, `animejs@4.5.0`, `async@3.2.6`, `builder-util-runtime@9.7.1`, `cacheable-lookup@5.0.4`, `cacheable-request@7.0.4`, `clone-response@1.0.3`, `color-convert@3.1.3`, `color-name@2.1.0`, `color-string@2.1.4`, `color@5.0.3`, `debug@4.4.3`, `decompress-response@6.0.0`, `defer-to-connect@2.0.1`, `discord-rpc-patch@4.0.1`, `ejs-electron@3.0.0`, `electron-updater@6.8.12`, `enabled@2.0.0`, `end-of-stream@1.4.5`, `fast-fifo@1.3.2`, `fecha@4.2.3`, `fflate@0.6.11`, `fn.name@1.1.0`, `fs-extra@10.1.0`, `fs-extra@11.4.1`, `get-stream@5.2.0`, `github-syntax-dark@0.5.0`, `got@11.8.6`, `http2-wrapper@1.0.3`, `is-stream@2.0.1`, `jquery@4.1.0`, `js-yaml@4.3.2`, `json-buffer@3.0.1`, `jsonfile@6.2.0`, `keyv@4.5.4`, `kuler@2.0.0`, `lazy-val@1.0.5`, `lodash.escaperegexp@4.1.2`, `lodash.isequal@4.5.0`, `lodash.merge@4.6.2`, `logform@2.7.0`, `lowercase-keys@2.0.0`, `luxon@3.7.2`, `meshoptimizer@0.18.1`, `mime@3.0.0`, `mimic-response@1.0.1`, `mimic-response@3.1.0`, `ms@2.1.3`, `node-fetch@2.7.0`, `node-stream-zip@1.15.0`, `normalize-url@6.1.0`, `one-time@1.0.0`, `p-cancelable@2.1.1`, `pump@3.0.3`, `quick-lru@5.1.1`, `readable-stream@3.6.2`, `resolve-alpn@1.2.1`, `responselike@2.0.1`, `reusify@1.1.0`, `safe-buffer@5.2.1`, `safe-stable-stringify@2.5.0`, `skinview-utils@0.7.1`, `skinview3d@3.4.2`, `stack-trace@0.0.10`, `streamx@2.23.0`, `string_decoder@1.3.0`, `tar-fs@3.1.1`, `tar-stream@3.1.7`, `text-hex@1.0.0`, `three@0.156.1`, `tiny-typed-emitter@2.1.0`, `toml@5.0.1`, `tr46@0.0.3`, `triple-beam@1.4.1`, `undici-types@7.24.6`, `universalify@2.0.1`, `util-deprecate@1.0.2`, `whatwg-url@5.0.0`, `winston-transport@4.9.0`, `winston@3.19.0`, `ws@7.5.14`.

### Python-2.0

`argparse@2.0.1`.

### UNLICENSED

`helios-distribution-types@1.3.0`.
