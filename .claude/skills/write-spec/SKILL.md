---
name: write-spec
description: Write or update a feature or app spec in docs/specs/ from the owner's description. Use at the start of any new app or feature, before planning or coding.
---
# Write a spec

1. Read the root `CLAUDE.md`, the app's `CLAUDE.md` if any, and existing specs and decisions for this app.
2. Copy `docs/specs/TEMPLATE.md` to `docs/specs/<app>-<feature>.md` (kebab-case, English).
3. Fill every section from what the owner said. Do not invent requirements: when something is unclear, add it to **Open decisions** as a question with 2–4 options and a recommendation.
4. Write Spanish screen titles and labels in the **Screens and flows** section exactly as they will appear in the UI.
5. Leave **Tasks** empty; `plan-feature` fills it.
6. Open a PR with only the spec, and ask the owner to answer the open decisions. Do not start building until the spec status is **Approved**.
