# Code signing policy

**Draft — SignPath Foundation has not approved or activated signing for MCSquad Launcher.** This document describes the proposed policy, not controls already in force.

## Project and roles

The project is [wally720/MCSquad](https://github.com/wally720/MCSquad). GitHub identifies [wally720](https://github.com/wally720) as the repository owner, and the repository records that account's maintenance contributions. This does not establish additional personnel, permissions or active signing roles.

| Role | Proposed responsibility | Assignment |
| --- | --- | --- |
| Authors | Maintain source, packaging configuration and build scripts. | Confirm the trusted committer roster with the repository owner. |
| Reviewers | Review contributions from non-committers and changes to inherited upstream code, including workflow and packaging changes. | Owner to designate and document the reviewers. |
| Signing approvers | Manually approve every signing request after checking the source revision, build provenance and signing scope. | Owner to designate and document the approvers. |

Everyone in these roles must use MFA for both GitHub and SignPath. The project must confirm enforcement and role assignments before enabling signing. The team must be able to investigate suspected policy violations and establish the root cause.

## Build and artifact checks

- Verify each proposed artifact against the exact reviewed GitHub commit and a traceable build from that commit. Do not sign locally substituted files.
- Require manual approval for each release. Confirm the designated product name and consistent build version for files submitted for signing.
- Sign only eligible project artifacts. Do not apply the project certificate to third-party binaries; document the origin and license of any included binary and confirm its eligibility separately.
- Disclose connections and data handling in the [privacy policy](PRIVACY.md).

## Publication after activation

Publish a link labeled **Code signing policy** on the project homepage, GitHub download/release pages and the download page on the project website, if it serves downloads. Confirm the destinations with the owner before submission. The attribution below is staged only; publish it as an active service statement only after admission and activation:

> Free code signing provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/).
