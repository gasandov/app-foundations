# Development cycle

Every app and feature goes through the same steps. Each step has a Claude skill.

| Step | Skill | Output |
|---|---|---|
| 1. Spec | `write-spec` | `docs/specs/<app>-<feature>.md` |
| 2. Decisions | `record-decision` | `docs/decisions/NNNN-<title>.md`, after the owner chooses |
| 3. Plan | `plan-feature` | Task list in the spec, split into small PRs |
| 4. Build | `build-feature` | Branch + PR with code, tests and Spanish strings |
| 5. Review | subagents `code-reviewer`, `test-writer`, `spanish-ui-checker` | Findings fixed before the owner reviews |
| 6. Release | `prepare-release` | Version, changelog, release checklist |

New app: run the `new-app` skill first, which creates `apps/<name>/` with its own `CLAUDE.md`.

## Branches and PRs
- Branch names: `feat/<app>/<short-name>`, `fix/<app>/<short-name>`, `kit/<short-name>` for kit changes.
- One PR per task, at most 40 changed files (split into stacked PRs if needed). PRs target `main`; `main` is protected (no direct pushes, no force pushes).
- Before pushing, the Husky hooks must pass: `pnpm check` runs everything CI runs.
- The owner reviews and merges.

## Decisions
Anything with lasting impact (stack, services, data model, cost) is the owner's call. Claude proposes options; the owner picks; Claude records it.
