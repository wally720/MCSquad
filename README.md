# MCSquad Launcher

MCSquad Launcher is a desktop launcher for joining MCSquad's modded Minecraft Java Edition servers. It signs in with Microsoft, downloads and updates the files required by the selected server, and starts the game with the appropriate Java runtime.

## Download and install

Download the installer for your system from [MCSquad GitHub Releases](https://github.com/wally720/MCSquad/releases). The current release documented here is [1.1.11](https://github.com/wally720/MCSquad/releases/tag/v1.1.11).

| Platform | Asset | Installation |
| --- | --- | --- |
| Windows x64 | `MCSquad-Launcher-setup-1.1.11.exe` | Run the installer and follow its prompts. |
| macOS 13 Ventura or later | `MCSquad-Launcher-setup-1.1.11-arm64.dmg` (Apple Silicon) or `MCSquad-Launcher-setup-1.1.11-x64.dmg` (Intel) | Open the disk image and move the app to Applications. |
| Linux x64 | `MCSquad-Launcher-setup-1.1.11.AppImage` | Make the AppImage executable and run it on a distribution that supports AppImage. |

You need internet access, a Microsoft account that owns Minecraft: Java Edition, and enough free disk space and memory for the selected modpack. Game requirements vary by server. Use a supported, up-to-date OS; this release does not establish a minimum for every Windows build or Linux distribution.

## Uninstall

Close the launcher and Minecraft first. On Windows, uninstall MCSquad Launcher from **Settings → Apps**. On macOS, remove the app from **Applications**. On Linux, delete the AppImage. These steps do not necessarily remove settings or game files. To remove those separately, see [Delete local data](PRIVACY.md#delete-local-data).

## Build from source

Use the Node.js version in [`.nvmrc`](.nvmrc) (26.13.1) and npm 12.2.3. Build on the target OS with its native packaging prerequisites.

```sh
git clone https://github.com/wally720/MCSquad.git
cd MCSquad
npm ci
npm run lint
npm test
npm run dist -- --publish never
```

On Windows PowerShell, use `npm.cmd run dist -- --publish never` if needed to pass the separator literally. The artifacts are written to `dist/`. Use `npm start` to run the launcher from source without packaging. See the [build workflow](.github/workflows/) for the current CI environment.

## Code signing policy

See the [draft code signing policy](CODE_SIGNING.md) and [privacy policy](PRIVACY.md). SignPath Foundation signing is not active.

## Credits and licensing

MCSquad Launcher is a fork of [Helios Launcher](https://github.com/dscalzi/HeliosLauncher) by Daniel D. Scalzi and its contributors. The inherited MIT notice is preserved in [LICENSE.txt](LICENSE.txt). The licensing of MCSquad-specific contributions and certain bundled components still needs confirmation; the upstream notice does not establish that the entire installer is MIT-licensed. See [Third-party notices](THIRD_PARTY_NOTICES.md).
