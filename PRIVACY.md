# MCSquad Launcher privacy policy

This policy describes the behavior identified in the MCSquad Launcher 1.1.11 source. It covers the launcher itself, not the separate privacy practices of Minecraft servers, modpacks or other software you run.

## What connects to the network

| Service | When and why | Data involved |
| --- | --- | --- |
| Microsoft, Xbox Live and Minecraft | When you sign in; the launcher also validates the selected account and may refresh a saved session without asking you to sign in again. | Credentials are entered on Microsoft's sign-in page. The launcher receives an authorization code and exchanges tokens to authenticate with Xbox Live and Minecraft and obtain the game profile. See [Microsoft's privacy statement](https://www.microsoft.com/privacy/privacystatement). |
| Firebase Storage / Google Cloud Storage | The launcher fetches the MCSquad server and file catalog from a project-configured endpoint during startup. | The catalog request exposes ordinary connection information such as the IP address and requested resource. This request does not use a Microsoft account token. See [Firebase privacy information](https://firebase.google.com/support/privacy) and [Google's privacy policy](https://policies.google.com/privacy). |
| Game and content hosts | When preparing the selected installation, the launcher requests Minecraft files and, as needed, Java and server-specific game files from their configured hosts. | The hosts can see connection metadata and which files were requested. Joining a server or using a mod can involve additional connections by the game or mod. |
| GitHub | The packaged launcher checks for updates and may fetch release metadata or update files. Its release history uses the GitHub Releases Atom feed. | GitHub can receive connection metadata and the release resources requested. See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). |
| MCHeads | Account and avatar views request skins or rendered player images when displayed. | The request URL can contain your Minecraft profile UUID. MCHeads can also see normal connection metadata. See [MCHeads](https://mc-heads.net/); no separate privacy statement was verified for that service. |
| Discord | When starting a game, Rich Presence may activate if both the distribution and selected server configure it and the local Discord client is available. | The launcher uses local Discord IPC to send activity details such as game state, a server short ID, images and a timestamp. Discord may share activity according to your settings. See [Discord's privacy policy](https://discord.com/privacy). |

External links you choose to open are handled by your browser. The table does not make claims about provider-side log retention or processing beyond what the launcher source shows.

## What is stored on your device

The launcher stores settings, selected accounts and servers, account names and identifiers, Minecraft access tokens, and Microsoft access and refresh tokens in a local `config.json` under Electron's user-data directory. The launcher does not explicitly encrypt this file. Do not share it or include it in support attachments. The launcher also stores cached distribution data locally and keeps downloaded game files, instances and Java runtimes in the configured data directory.

## Controls available now

You can remove a stored account in the launcher, select a different game data directory, and use Discord's own activity-privacy settings. These controls do not disable the launcher's startup connections; the current installer does not offer privacy options for Firebase, update checks or avatar requests. Removing local data does not remove information already held by third-party providers.

## Delete local data

1. If available, remove the account in launcher settings. Note the configured game data directory and back up any worlds, screenshots or settings you want to keep.
2. Quit the launcher and Minecraft. Remove the launcher's Electron user-data directory (the MCSquad folder under your system's app-data, Application Support or XDG configuration directory). This removes the local `config.json` and launcher cache. Check the legacy `.mcsquadlauncher/config.json` as well if you used an older release.
3. If you also want to delete game files, remove the configured data directory after checking its contents. Its default is `%APPDATA%\.mcsquadlauncher` on Windows, `~/Library/Application Support/.mcsquadlauncher` on macOS and `~/.mcsquadlauncher` on a standard Linux environment. Do not delete a shared directory or one whose contents you want to keep.

For privacy questions, [contact the repository owner through GitHub](https://github.com/wally720). Do not post tokens, account files or other private information in a public issue.
