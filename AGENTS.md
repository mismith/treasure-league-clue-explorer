# Maintaining Treasure League

- Preserve the existing Angular beta UI, Facebook login, hunt membership, clues, comments, reactions, and embedded attachments.
- Shared project: `firebase-mismith`; database root: `/treasure-league`; Auth tenant: `treasure-league-c1qrp`.
- Use Node from `.nvmrc`; `npm run build` assembles the static site without dependency installation.
- Deploy only Hosting: `npx -y firebase-tools@15.38.1 deploy --project firebase-mismith --only hosting`.
- Shared security rules preserve the original hunt/member permissions; never deploy root-wide rules from a legacy app into the shared project.
- Facebook uses the original provider app and imported UIDs. Real Facebook login and reversible editing must pass before replacing the original Pages site.
- FirebaseFileUploader v0.4.2 is vendored from commit 19b3e455e8f6c8675b79c125d196c1818da39080 because RawGit no longer serves it; only reference detection is adapted to SDK 8.
- Keep data exports, authentication secrets, and private backups out of Git.

## Retirement completed

- Owner Facebook login, existing hunts/clues and comment create/edit/delete passed; the original `firebase-treasure-league` project is retired.
- Earlier pre-retirement gates above have been completed. Deploy only the consolidated site in `firebase-mismith`. Public Facebook App Review remains deferred; owner/admin use is verified.
