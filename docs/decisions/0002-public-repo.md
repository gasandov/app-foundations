# 0002. Public repository with a protected main branch

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
The owner wants `main` protected at all times at no cost. GitHub Free only offers branch protection and rulesets on public repositories.

## Options considered
1. **Public repo** — free, enforced protection; code visible to anyone.
2. **Private repo + GitHub Pro** (~US$4/month) — enforced protection, private code.
3. **Private repo, free** — PRs by convention only, not enforced.

## Decision
Public repo, with a `protect-main` ruleset (PR required, no force pushes, no deletion).

## Consequences
No secrets may ever be committed. Revisit if an app needs private code.
