---
name: build-feature
description: Implement one planned task as a branch and pull request with code, tests and Spanish UI strings. Use for each task in a spec's Tasks list.
---
# Build a feature task

1. Pick the next unchecked task from the spec. Create a branch `feat/<app>/<short-name>` from the latest `main`.
2. Implement it following the root and app `CLAUDE.md` rules. Code and comments in English; every user-facing string in Spanish, in the app's translation files.
3. Add or update automated tests for any logic. Run the app's lint, type check and tests locally; fix failures.
4. Run the subagents before opening the PR: `code-reviewer`, `test-writer` (if logic changed), `spanish-ui-checker` and `ux-reviewer` (if UI changed). Fix what they find.
5. Open a PR to `main` using the PR template. Include a manual check list for any screen changes.
6. Tick the task in the spec in the same PR. Never merge it yourself; the owner merges.
