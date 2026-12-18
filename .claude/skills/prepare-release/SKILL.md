---
name: prepare-release
description: Prepare a release of one app: version bump, changelog, and a release checklist for the owner. Use when a set of merged features is ready to ship.
---
# Prepare a release

1. List PRs merged into `main` for the app since its last release tag (`<app>-vX.Y.Z`).
2. Propose the next version (semantic versioning) and ask the owner to confirm.
3. On a branch `release/<app>-vX.Y.Z`, bump the version and update `apps/<app>/CHANGELOG.md` (English, grouped by Added / Changed / Fixed).
4. Add a release checklist to the PR: tests green, manual screen checks done, Spanish strings reviewed, no secrets, store/hosting steps.
5. After the owner merges, give them the exact tag and deploy steps. Never publish to an app store or production without the owner's go-ahead.
