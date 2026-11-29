# SignPath Foundation readiness: BLOCKED

**Reviewed:** 2026-11-29 · **Source:** `origin/master` at `f8d1983428eb7ab13791522a243a48f77efff788` · **Launcher:** 1.1.11 · **Review branch:** `feature/signpath-readiness`

Do not submit the admission application yet. The published Windows installer contains a runtime dependency declared `UNLICENSED`, without a verified OSI-approved license grant. The current NSIS setup also lacks the installation-time privacy policy and disable options relevant to automatic transfers such as Minecraft UUID requests to MCHeads. Neither problem is fixed by publishing documentation. Separately, Helios fork eligibility still needs clarification. This report is not an admission decision by SignPath.

## Eligibility matrix

Status describes the available evidence; draft policies do not count as controls already implemented. See the [Foundation's terms](https://signpath.org/terms) for the distinction between a free OSS subscription and use of the Foundation's certificate.

| Requirement | Status | Evidence and next step |
| --- | --- | --- |
| Open-source license for all components; no proprietary code or commercial dual licensing | **Blocked** | Published Windows ASAR contains `helios-distribution-types@1.3.0` declaring `UNLICENSED`. Establish an approved grant or obtain authorization to change packaging/code. Confirm the JAR, fonts and other assets listed in [third-party notices](../THIRD_PARTY_NOTICES.md). No clearance for proprietary components or system-library exceptions is assumed. |
| Active, public, maintained and already released in the intended form | Supported | [Public repository](https://github.com/wally720/MCSquad), [modernization PR](https://github.com/wally720/MCSquad/pull/11) and [v1.1.11 release](https://github.com/wally720/MCSquad/releases/tag/v1.1.11) with Windows NSIS, Intel/Apple Silicon DMGs and Linux AppImage. Foundation reputation review remains external. |
| Feature documentation on the download page | Pending publication | [New README](../README.md) describes features and downloads. Add the relevant text to the actual download surfaces as owner follow-up; no published page was changed. |
| No malware, unwanted programs or offensive tooling | No such purpose identified in scope | Launcher source and documented functionality are for installing and running Minecraft configurations. This is a documentary review, not a scanner result or an attestation about external content. |
| Ownership, authorship and upstream fork conditions | Fork visible; signature eligibility unresolved | GitHub shows the fork and repository owner. Verify responsibility for all reviewed sources and build scripts. The Helios EXE examined was unsigned; see evidence below. |
| No signing of third-party binaries | Draft only | Limit the intended signing scope to eligible project artifacts. Confirm packaging and artifact boundaries under the terms. |
| Privacy disclosures and installer controls | **Blocked** | [Privacy policy draft](../PRIVACY.md) documents the transfers. The launcher sends a profile identifier to the fixed MCHeads host when certain views render; the NSIS configuration and inspected build resources provide no policy display or disable options at install time. Confirm the exact functions subject to the clause with SignPath; any required installer or functional change needs separate authorization. |
| Warn before system configuration changes; provide uninstall | Partial | NSIS is assisted, per-user by default and can request elevation; README supplies uninstall and local data-removal instructions. No installer was executed; actual prompts and platform-specific warnings are not independently verified. |
| MFA, named roles, reviews, manual approval and complaint investigation | Pending confirmation | [Draft policy](../CODE_SIGNING.md) identifies the public repo owner and proposes controls. Confirm actual staff, permissions, MFA and review practices; do not assume that these controls are enforced. |
| Policy on the homepage and download/release pages | Pending publication | Draft is linked from the branch README. Owner must confirm and update the external/public locations, including the proposed project site [mcsquad.cc](https://mcsquad.cc/) if used for downloads. Site content was not verified. Activate service attribution only after admission and signing activation. |
| Verifiable build, restricted artifact metadata and acceptance of technical constraints | Pending implementation/verification | Existing [workflow](../.github/workflows/build.yml) checks out GitHub source, sets up Node/npm and Python, runs CI checks and packages on three hosts. It only publishes on matching version tags. No SignPath provenance or approval integration exists. Check exact GitHub run-to-artifact provenance and executable metadata; the source and installer dependency inventories differ. |

## Helios fork and Authenticode

GitHub identifies MCSquad as a fork of [dscalzi/HeliosLauncher](https://github.com/dscalzi/HeliosLauncher). The local `upstream/master` reference and MCSquad have merge base `86e4316b963b54ff052be9ec80f316b8f842cf87`; MCSquad history also records the upstream master merge at `47da343`. The Helios release commit `ae0e9e2` is in that upstream master ancestry. No evidence was found that the intended MCSquad signing branch derives from another upstream release branch that is routinely signed.

| Evidence | Result |
| --- | --- |
| Release and Windows asset | [Helios v2.2.1](https://github.com/dscalzi/HeliosLauncher/releases/tag/v2.2.1), [Helios-Launcher-setup-2.2.1.exe](https://github.com/dscalzi/HeliosLauncher/releases/download/v2.2.1/Helios-Launcher-setup-2.2.1.exe) |
| SHA-256 | `A8C6BC35DFA3F544416497ACB46B5362192CF68E61414103B3BFB7A8DAEEE84C` |
| PowerShell `Get-AuthenticodeSignature` | `NotSigned`; no signer certificate or publisher identity from Authenticode. Installer downloaded to a temporary directory and not executed. |

The verified Git commit signature on the release page is not an installer signature. This single EXE establishes its own status, not the upstream release-signing history. Keep the fork relationship visible. Do not claim that the fork requirement is satisfied.

## Installer evidence and scope

The Windows v1.1.11 EXE (SHA-256 `998194C4B2F450D32B6BC105F0CBA5D2DA8F7B58C9683E20872545144C430B97`, Authenticode `NotSigned`) was inspected offline by extracting the embedded 7z payload and reading the ASAR metadata, without running the installer. The extract confirmed the JAR, fonts, soundtrack, Electron/Chromium notices and npm packages. The archive identifies itself as 1.1.11. The remote tag `v1.1.11` points to the analyzed commit, but the published archive and lockfile do not match at all dependency paths; the cause was not established. The [third-party inventory](../THIRD_PARTY_NOTICES.md) distinguishes evidence from packaging assumptions. No private mod, mod repository, modpack, downloaded-content license or distribution-infrastructure audit was performed.

The historical Helios MIT notice remains unchanged. Project-level licensing still needs rights-holder confirmation for the MCSquad contributions; neither manifest is changed to MIT. The repo stays public and `private: true` stays unchanged in npm metadata.

## Documentary security review and checks

The [modernization report](technology-upgrade-report.md) documents the existing baseline. Only Foundation-required gates were carried into this report. Its terms require user privacy and security, but do not prescribe specific Electron settings or a dependency-audit command. This review does not treat historical hardening recommendations as individually mandated or certify that existing risks are resolved. The installer privacy gap is recorded above, not implemented.

| Evidence | Result |
| --- | --- |
| `npm run lint` | Pass (exit 0). |
| `npm test` | Pass (2/2: EJS rendering and ZIP compatibility). |
| Local environment | Existing modules, Node 24.22.1 and npm 12.2.1. This was not a run of the pinned build toolchain or the hosted OS matrix. |
| Post-modernization tests | The owner confirmed real Microsoft sign-in, Minecraft download and execution, and macOS/Linux builds. The original report marked these areas `BLOCKED`; the later evidence is owner-provided, not rerun here. No broader result is inferred for the original tests. |

No `npm ci`, `npm audit`, new security audit, installer execution or functional retesting was performed. Optional hardening and changes to the distribution system remain out of scope.

## Changed files

| File | Purpose |
| --- | --- |
| [README.md](../README.md) | Project-specific downloads, installation, uninstallation, build steps, credits and policy links. |
| [PRIVACY.md](../PRIVACY.md) | Network flows, local data, current controls and deletion steps. |
| [CODE_SIGNING.md](../CODE_SIGNING.md) | Inactive policy draft with proposed roles, provenance checks and approval rules. |
| [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) | Installer evidence, license inventory and unresolved grants. |
| `docs/signpath-readiness.md` | Findings, blockers, owner checklist and English application draft. |

## Before submitting

1. Confirm rights to MCSquad contributions and clear the installer license blockers. Obtain authorization before changing packaged components or source.
2. Confirm the installer privacy requirements with SignPath and obtain authorization for any necessary control or UI changes.
3. Clarify the upstream signature and branch requirements. Confirm owners, MFA, reviewers and approvers, then collect provenance for the intended Windows release.
4. Verify the public download locations and publish the required policy links. Replace the draft links below with public URLs. The owner can then use the [official application page](https://signpath.org/apply).

## English application draft — do not submit until blockers are resolved

- **Project:** MCSquad Launcher
- **Repository:** https://github.com/wally720/MCSquad
- **Project site:** https://mcsquad.cc/ (owner to confirm as a public project/download page)
- **Existing releases:** https://github.com/wally720/MCSquad/releases
- **Current release:** https://github.com/wally720/MCSquad/releases/tag/v1.1.11

MCSquad Launcher is a desktop launcher for modded Minecraft Java Edition servers operated by MCSquad. It provides Microsoft sign-in and prepares and starts the game with the files and Java runtime needed for the selected server. It ships a Windows x64 NSIS installer, macOS DMGs for Intel and Apple Silicon, and a Linux x64 AppImage. We seek signing for eligible Windows releases so users can verify the source and publisher of the installers they download.

The public repository is a visible fork of Daniel D. Scalzi's Helios Launcher and preserves the original MIT license notice. The current MCSquad package declares `UNLICENSED`; rights for MCSquad-specific contributions and the bundled items flagged in our notices are not yet fully verified. We are not representing the complete installer as OSI-licensed. The launcher uses Electron 45.5.0 and JavaScript. GitHub Actions runs lint and unit tests and packages the launcher with electron-builder from repository source; the build is configured for Node 26.13.1 and npm 12.2.3. The published Windows installer and current lockfile are not identical in all dependency versions, and we will verify artifact provenance before requesting signing.

Draft materials: [Code signing policy](../CODE_SIGNING.md), [Privacy policy](../PRIVACY.md), [Third-party notices](../THIRD_PARTY_NOTICES.md). Our current installer does not display the privacy policy or provide installation-time opt-outs. We have not enabled Foundation signing and have not yet confirmed the signing roles and MFA controls.

**Fork clarification:** We downloaded the official Helios Launcher v2.2.1 Windows installer and found no Authenticode signature. Our Windows release branch traces back to Helios master. What evidence would you need to establish whether this fork can qualify if upstream does not routinely sign Windows builds for that branch?

**Privacy and packaging clarification:** Our privacy draft describes automatic network requests, including avatar requests containing a Minecraft profile UUID. We are treating installation-time disclosure and disable controls as outstanding. Please confirm which flows require controls, and whether the public-domain XZ for Java 1.9 code bundled in the inherited JAR is acceptable under your license rules. We are not requesting approval for components with unresolved redistribution rights.

## Official sources

- [SignPath Foundation](https://signpath.org/), [program terms](https://signpath.org/terms), [about](https://signpath.org/about) and [application](https://signpath.org/apply).
- [SignPath.io](https://about.signpath.io/) was referenced by the Foundation; the site returned a fetch error during this review. The requirement findings above rely on the Foundation's published terms.
- [MCSquad repository](https://github.com/wally720/MCSquad), [MCSquad v1.1.11 assets](https://github.com/wally720/MCSquad/releases/tag/v1.1.11), and [upstream v2.2.1 assets](https://github.com/dscalzi/HeliosLauncher/releases/tag/v2.2.1).
