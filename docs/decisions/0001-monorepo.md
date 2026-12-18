# 0001. One monorepo for the kit and all apps

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
The owner is building many apps and wants the same development cycle, Claude skills and shared code across all of them.

## Options considered
1. **One monorepo** — kit at the root, apps under `apps/`, shared code under `packages/`. One CI, one set of rules.
2. **Kit repo + one repo per app** — each app copies the kit; kit updates must be synced into every app.

## Decision
One monorepo.

## Consequences
Skills, rules and shared packages live in one place. Moving one app out later (e.g. to make it private) requires extracting its folder with history.
