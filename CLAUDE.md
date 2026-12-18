# Monorepo rules (apply to every app here)

This repository is a monorepo that holds a reusable development kit and every app built with it.

## Layout
- `apps/<name>/` — one folder per app (first app: `apps/recetas`). Each app may add its own `CLAUDE.md` with app-specific rules.
- `packages/<name>/` — code shared by more than one app.
- `docs/` — workflow, decision records (`docs/decisions/`) and specs (`docs/specs/`).
- `.claude/skills/` and `.claude/agents/` — the reusable development cycle.

## Hard rules
1. **Ask before deciding.** Never choose a stack, library, service, hosting provider, paid plan or data model on your own. Present 2–4 options with costs and a recommendation, wait for the owner's answer, then record it with the `record-decision` skill.
2. **Free first.** Prefer free tiers and free/open-source tools. State any recurring cost before proposing it.
3. **Language.** All code, comments, commit messages, docs and PRs are in **English**. All user-facing text (UI labels, messages, notifications, emails) is in **Spanish**, kept in translation files, never hard-coded in components.
4. **Pull requests only.** Never push to `main`. Work on a branch, open a PR targeting `main`, and let the owner review and merge. Keep PRs small and focused.
5. **No secrets in the repo.** The repo is public. Keys go in environment variables or the platform's secret store; commit only `.env.example`.
6. **Tests with logic.** Business logic (calculations, parsing, data transforms) ships with automated tests. Screens get a manual check list in the PR.

## Development cycle
Follow `docs/workflow.md`: spec → decisions → plan → build → review → release. Each step has a skill in `.claude/skills/`.
