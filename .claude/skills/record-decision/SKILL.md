---
name: record-decision
description: Present options for a lasting choice (stack, library, service, hosting, data model, paid plan) to the owner and record their answer as a decision record. Use whenever such a choice comes up; never decide alone.
---
# Record a decision

1. **Ask first.** Present 2–4 options to the owner. For each give: what it is, monthly cost (free tier limits included), main pros and cons for this project. Recommend one and say why in one sentence.
2. Wait for the owner's answer. Do not build on any option before they choose.
3. Find the next number in `docs/decisions/` and copy `0000-template.md` to `NNNN-<kebab-title>.md`.
4. Fill it in, quoting the owner's choice. Set **Decided by** to the owner.
5. If it replaces an older decision, set the old record's status to `Superseded by NNNN`.
6. Commit it in the PR that first depends on it, or in its own PR.
