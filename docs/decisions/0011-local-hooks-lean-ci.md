# 0011. Local Git hooks first, lean CI

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
The owner wants checks to run on the developer's machine so CI time isn't wasted, and to stay well inside GitHub Actions limits. (Standard GitHub-hosted runners are free for public repositories, but that can change and the repo may go private.)

## Decision
- **Husky** + **lint-staged**: pre-commit formats and lints staged files; pre-push runs type check and tests.
- CI runs only on pull requests to `main` (not on pushes), cancels superseded runs, has short timeouts, and the apps job only runs when app or package files change.
- PRs stay at or under 40 changed files when possible.

## Consequences
Contributors need `pnpm install` once so the hooks are installed. A required status check for the apps job would stay pending on docs-only PRs because of the path filter; don't make it required without changing that.
