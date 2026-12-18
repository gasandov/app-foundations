---
name: plan-feature
description: Turn an approved spec into an ordered list of small pull requests with acceptance criteria. Use after a spec is approved and before writing code.
---
# Plan a feature

1. Confirm the spec in `docs/specs/` is **Approved** and has no unanswered open decisions. If not, stop and ask the owner.
2. Split the work into tasks that each fit one small PR (ideally under ~400 changed lines). Order them so each PR leaves the app working.
3. For each task write: title, what changes, acceptance criteria, tests to add, and any Spanish strings to add.
4. Put shared logic in `packages/` only when a second app needs it; otherwise keep it in the app.
5. Write the list into the spec's **Tasks** section and share it with the owner for edits before building.
