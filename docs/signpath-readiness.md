# SignPath Foundation readiness: evidence and decisions

**Reviewed:** 2026-11-29 · **Source:** `origin/master` at `f8d1983428eb7ab13791522a243a48f77efff788` · **Launcher:** 1.1.11 · **Review branch:** `feature/signpath-readiness`

**Decision: defer submission, not a finding of ineligibility.** The shipped artifact has unresolved license evidence. The MCHeads transfer and absence of installer controls are confirmed; whether SignPath applies its installation clause to that flow is open. The inspected Helios EXE is unsigned; upstream signing history and fork eligibility are open.


## Eligibility matrix

Status describes the available evidence; draft policies do not count as controls already implemented. See the [Foundation's terms](https://signpath.org/terms) for the distinction between a free OSS subscription and use of the Foundation's certificate.

| Requirement | Status | Evidence and next step |
| --- | --- | --- |
| Open-source license for all components; no proprietary code or commercial dual licensing | **Evidence missing** | Published Windows ASAR contains `helios-distribution-types@1.3.0` declaring `UNLICENSED`. Establish an approved grant or obtain authorization to change packaging/code. Confirm the JAR, fonts and other assets listed in [third-party notices](../THIRD_PARTY_NOTICES.md). No clearance for proprietary components or system-library exceptions is assumed. |
| Active, public, maintained and already released in the intended form | Supported | [Public repository](https://github.com/wally720/MCSquad), [modernization PR](https://github.com/wally720/MCSquad/pull/11) and [v1.1.11 release](https://github.com/wally720/MCSquad/releases/tag/v1.1.11) with Windows NSIS, Intel/Apple Silicon DMGs and Linux AppImage. Foundation reputation review remains external. |
| Feature documentation on the download page | Pending publication | [New README](../README.md) describes features and downloads. Add the relevant text to the actual download surfaces as owner follow-up; no published page was changed. |
| No malware, unwanted programs or offensive tooling | No such purpose identified in scope | Launcher source and documented functionality are for installing and running Minecraft configurations. This is a documentary review, not a scanner result or an attestation about external content. |
| Ownership, authorship and upstream fork conditions | Fork visible; signature eligibility unresolved | GitHub shows the fork and repository owner. Verify responsibility for all reviewed sources and build scripts. The Helios EXE examined was unsigned; see evidence below. |
| No signing of third-party binaries | Draft only | Limit the intended signing scope to eligible project artifacts. Confirm packaging and artifact boundaries under the terms. |
| Privacy disclosures and installer controls | **Technical facts confirmed; applicability open** | [Privacy policy draft](../PRIVACY.md) documents the transfers. The launcher sends a profile identifier to the fixed MCHeads host when certain views render; the NSIS configuration and inspected build resources provide no policy display or disable options at install time. Confirm the exact functions subject to the clause with SignPath; any required installer or functional change needs separate authorization. |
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

The historical Helios MIT notice remains unchanged. The repository’s root npm metadata now declares MIT for MCSquad code that the project has the right to license. This does not change licenses of dependencies or assets, or the metadata already shipped in v1.1.11. The repo stays public and `private: true` stays unchanged in npm metadata.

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

## Resolution plan — before submitting

| Point | Confirmed | Evidence to request and who can provide it | Decision after the reply |
| --- | --- | --- | --- |
| MCSquad and bundled licenses | Current root metadata declares MIT for MCSquad code the project has the right to license. The published installer still includes `helios-distribution-types@1.3.0` declaring `UNLICENSED`. No qualifying grant for its exact shipped version, the identified fonts or the PackXZExtract JAR was verified. That is not proof that no grant exists. | MCSquad's owner and relevant contributors: written authority to license MCSquad-specific contributions. Helios/package and JAR rights holders, font rights holders or suppliers: license text or written grant that identifies the shipped files and versions, covers redistribution of compiled assets, and permits the intended Open Source distribution. For XZ 1.9, ask SignPath whether the documented public-domain dedication meets its criteria. | Record a verified grant and its obligations if it both permits distribution and satisfies the program. A redistribution-only permission may address distribution without meeting SignPath's OSS terms. If a grant remains missing or is ineligible, keep submission on hold and separately evaluate removing or replacing only that component. Do not change package metadata or packaging on assumption. |
| MCHeads and installer privacy | Certain views automatically request an avatar from the launcher-selected MCHeads host using the Minecraft UUID. The inspected NSIS build resources offer neither installation-time policy display nor a disable option. | SignPath: a written ruling on whether this specific flow is covered, and whether disabling only third-party avatar requests at installation is sufficient. Supply the data field, fixed destination and trigger, not users' UUIDs. | If the clause applies, the minimal proposed change is a policy screen and an installation choice specifically for MCHeads avatars. Persist that choice before first launch; when disabled, prevent the request and display a local placeholder. Acceptance: no MCHeads network request on first launch or after restart with the option disabled. If SignPath says the clause does not apply, do not add a new installer control on that basis; still disclose the flow. If the reply is ambiguous, leave the item open. |
| Helios fork | Visible GitHub fork; the inspected official v2.2.1 Windows EXE returned `NotSigned`. A signed Git commit does not show that its binary was signed or that the upstream branch is routinely signed. | Helios maintainer: Windows release asset links, signing method, source branch and workflow for normally signed builds, or confirmation that Windows artifacts from the relevant branch are not normally signed. SignPath: whether this fork qualifies under the actual branch history and what evidence is acceptable. | If the upstream evidence matches our ancestry and SignPath accepts it, record it. If the relevant branch is not normally signed and SignPath says the clause precludes admission, stop this application path. Do not infer upstream history from one installer or change ancestry just to satisfy the wording. |

Start with the rights-holder requests and a single clarification to SignPath in parallel. Once the three questions are resolved, complete the already-listed operational checks (roles/MFA, artifact provenance and public policy links) before submitting. No installer or source change is requested now.

## English clarification drafts — not sent

### To Daniel Scalzi / the relevant Helios maintainers

**Subject:** License and Windows release-signing clarification for MCSquad Launcher

Hi Daniel,

Our MCSquad Launcher Windows installer bundles `helios-distribution-types@1.3.0` and `PackXZExtract 1.2.0`. The npm package declares `UNLICENSED`, and we have not verified an explicit license for the JAR. Could you link the license or grant for those exact versions, including whether it covers redistribution of the compiled artifacts? If someone else owns either grant, could you point us to the right contact?

We also inspected the official Helios Launcher v2.2.1 Windows setup EXE and found no Authenticode signature. Are Windows installers from the upstream branch that produced that release normally signed? If so, could you share representative release asset links and the corresponding source branch or signing workflow? We are not drawing a conclusion from the single installer.

Thanks!

### To the relevant rights holder (one request per unresolved item)

**Subject:** License evidence for [exact file or contribution]

Hi,

We are documenting the rights for [exact file, version, or contribution] included in MCSquad Launcher. Could you point us to the applicable license text or provide written confirmation identifying the material, the rights holder, and whether that grant allows redistribution in the compiled launcher installer under an Open Source license? Please also include any notice or attribution requirements.

Thanks!

### To SignPath Foundation — clarification only, not an application

**Subject:** Pre-application clarification: avatar requests, fork signing and public-domain dependency

Hello,

We maintain MCSquad Launcher, a visible fork of Helios Launcher. We are gathering evidence before applying and would appreciate clarification on three points:

1. Some launcher views automatically request a Minecraft avatar from the fixed MCHeads host, passing the Minecraft profile UUID. Our current NSIS installer does not show the privacy policy or offer an installation-time switch for this feature. Does this flow fall within your installation-time privacy clause? If so, would displaying the policy and providing an installer option that prevents all MCHeads avatar requests when disabled, with a local placeholder instead, be sufficient for this flow?
2. The official Helios v2.2.1 Windows setup EXE we inspected was not Authenticode-signed. We are checking upstream signing history rather than inferring it from that artifact. What branch and signed-build evidence would you accept? If the relevant upstream branch does not normally produce signed Windows builds, would that preclude signing the MCSquad Windows installer under the Foundation program?
3. Does the upstream public-domain dedication for XZ for Java 1.9 satisfy your licensing requirement when that component is bundled? We are handling the separate unresolved license for the enclosing JAR independently.

Thank you.


## English application draft — do not submit until blockers are resolved

- **Project:** MCSquad Launcher
- **Repository:** https://github.com/wally720/MCSquad
- **Project site:** https://mcsquad.cc/ (owner to confirm as a public project/download page)
- **Existing releases:** https://github.com/wally720/MCSquad/releases
- **Current release:** https://github.com/wally720/MCSquad/releases/tag/v1.1.11

MCSquad Launcher is a desktop launcher for modded Minecraft Java Edition servers operated by MCSquad. It provides Microsoft sign-in and prepares and starts the game with the files and Java runtime needed for the selected server. It ships a Windows x64 NSIS installer, macOS DMGs for Intel and Apple Silicon, and a Linux x64 AppImage. We seek signing for eligible Windows releases so users can verify the source and publisher of the installers they download.

MCSquad Launcher is a fork of Helios Launcher that we maintain independently. The official Helios Windows installer we checked does not have an Authenticode signature.

The project declares MIT for MCSquad code we have the right to license and preserves the original Helios notices. This does not cover third-party components; [license verification](../THIRD_PARTY_NOTICES.md) for the Windows installer is still open.

[Privacy policy](../PRIVACY.md) · [Draft code signing policy](../CODE_SIGNING.md)

## Official sources

- [SignPath Foundation](https://signpath.org/), [program terms](https://signpath.org/terms), [about](https://signpath.org/about) and [application](https://signpath.org/apply).
- [SignPath.io](https://about.signpath.io/) was referenced by the Foundation; the site returned a fetch error during this review. The requirement findings above rely on the Foundation's published terms.
- [MCSquad repository](https://github.com/wally720/MCSquad), [MCSquad v1.1.11 assets](https://github.com/wally720/MCSquad/releases/tag/v1.1.11), and [upstream v2.2.1 assets](https://github.com/dscalzi/HeliosLauncher/releases/tag/v2.2.1).
