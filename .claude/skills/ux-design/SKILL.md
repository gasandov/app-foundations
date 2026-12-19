---
name: ux-design
description: Propose colors, palettes, user flows and screen layouts for an app or feature, grounded in docs/ux-guidelines.md, and let the owner choose. Use when writing a spec, planning screens, or when the owner asks about look, feel or flow.
---
# Design the UX

1. Read `docs/ux-guidelines.md`, the root `CLAUDE.md`, the app's `CLAUDE.md`, its spec and any existing theme tokens or decisions in `docs/decisions/`.
2. Name the kind of app, its users (age, skill, context of use) and the one main job of the feature. Write them down in one or two lines.
3. **Palette** (only for a new app or a restyle): propose 2–3 palettes as theme tokens (`primary`, `onPrimary`, `background`, `surface`, `text`, `textMuted`, `border`, `success`, `warning`, `error`, `info`; light and dark values). For each give the feeling it creates, why it fits this kind of app, and the measured contrast ratios of text on background and `onPrimary` on `primary`. Recommend one.
4. **Flows:** for each main task write the steps (entry → screens → success → next step), the tap count, and the empty, loading, error and offline states. Write every screen title, button and message in Spanish exactly as it will appear.
5. **Engagement:** list how the feature earns return visits honestly (section 4). Flag anything that could become a dark pattern.
6. **Accessibility:** note labels, touch targets, text scaling and motion needs for each screen (section 5).
7. **Ask, don't decide.** Present the options with a recommendation and wait for the owner's choice. A palette, a navigation structure or a design library is a lasting choice: record it with the `record-decision` skill.
8. Put the chosen flows and Spanish copy into the spec's **Screens and flows** section, and the chosen palette into the app's theme tokens in the PR that first uses them.
