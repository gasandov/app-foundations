# UX guidelines

Shared knowledge for every app in this monorepo. The `ux-design` skill uses it to propose designs, and the `ux-reviewer` subagent uses it to review screens. Apps can add their own rules in `apps/<name>/CLAUDE.md`; those win where they differ.

These are defaults, not decisions. Palettes, flows and anything with lasting impact are still the owner's call (root `CLAUDE.md`, rule 1).

## 1. Principles

1. **One main task per screen.** The user should know what the screen is for and what to do next within a few seconds.
2. **Shortest path to value.** The app is useful before sign-up, setup or tutorials. Ask for things (accounts, permissions, preferences) only when they unlock something the user wants right now.
3. **Forgive mistakes.** Prefer undo over "Are you sure?". Keep user input when something fails. Destructive actions are clearly marked and reversible where possible.
4. **Be predictable.** Same action, same place, same word on every screen. Follow platform conventions (iOS, Android, web) over novelty.
5. **Respect the user's time and attention.** Engagement comes from the app being useful, never from tricks (see section 4).

## 2. Color and palettes

### Rules for any palette
- **Roles, not raw colors** (root `CLAUDE.md`, rule 10). Define tokens: `primary`, `onPrimary`, `secondary`, `background`, `surface`, `text`, `textMuted`, `border`, `success`, `warning`, `error`, `info`. Components use tokens only, never hex values. Light and dark values for each.
- **Contrast (WCAG 2.2 AA):** body text ≥ 4.5:1, large text (≥ 18 pt, or 14 pt bold) and icons/controls ≥ 3:1 against their background. Check both themes.
- **60-30-10:** about 60% neutral background, 30% surfaces/secondary, 10% accent. The accent marks the main action, so it loses its meaning if used everywhere.
- **Never color alone.** Pair color with an icon, text or shape (errors, selected chips, status), for color-blind users.
- **Semantic colors stay semantic.** Red means error or destructive, green means success. Do not use them as brand accents if it causes confusion.
- **Dark mode:** use dark grays (e.g. `#121212`), not pure black; lower accent saturation slightly; follow the system setting by default.
- **Photos and content first.** In content-heavy apps (recipes, shopping, media) the UI should be quiet so images carry the color.

### Starting points by kind of app
Use these as the first option to show the owner, with one or two alternatives. Always verify contrast with the final values.

| Kind of app | Feeling to create | Suggested direction | Avoid |
|---|---|---|---|
| Food, recipes, cooking | Appetite, warmth, home | Warm accent (tomato red, paprika orange, saffron yellow) on warm off-white; olive or herb green as secondary | Blue or purple as the main accent (suppresses appetite); gray-heavy UIs that dull photos |
| Finance, banking, budgeting | Trust, calm, control | Deep blue or teal primary, neutral grays, green/red only for gains/losses | Loud accents; red for anything except losses and errors |
| Health, wellness, fitness | Calm, energy, care | Soft greens and teals (calm) or a bright coral/lime accent (fitness energy) on light neutrals | Clinical pure white + harsh red; alarming colors for normal data |
| Productivity, tasks, notes | Focus, clarity | Mostly neutral, one clear accent (blue or indigo); strong typography hierarchy | Many competing colors |
| Kids and education | Joy, curiosity, safety | Bright, saturated primaries with generous rounded shapes; still meet contrast | Low-contrast pastels for text |
| Social, community | Friendliness, belonging | One vivid brand color (coral, violet, blue) on neutrals | Notification-red badges everywhere |
| Shopping, e-commerce | Confidence, action | Neutral canvas, one strong accent for the buy/add action | Fake-urgency reds (see section 4) |
| Travel, outdoors | Openness, adventure | Sky blue, sea teal, sand and earth tones | Dark, heavy UIs |
| Luxury, premium | Elegance | Black/white/cream with one metallic or deep jewel accent, lots of space | Busy layouts |

Cultural note: our apps are in Mexican Spanish. Warm, vivid colors feel natural and festive in Mexico; keep them for accents so the UI stays calm.

### Typography and spacing
- Use the platform's system font unless the owner chooses a brand font. Body ≥ 16 pt; line height 1.4–1.6.
- A clear scale (e.g. 12 / 14 / 16 / 20 / 24 / 32) and a 4 or 8 pt spacing grid.
- Support the user's text size setting (Dynamic Type / font scale) up to 200% without cutting text.

## 3. User flows

- **Map the main job first.** For each feature write the flow as steps: entry point → screens → success state → where the user goes next. Count taps for the most common task and try to reduce them.
- **Progressive disclosure.** Show the common options; hide advanced ones behind "Más opciones".
- **Every state is designed:** empty (explain and offer the first action), loading (skeletons over spinners for lists), error (say what happened and how to fix it, in plain words, with a retry), offline, success, and partial data.
- **Forms:** ask only what is needed; sensible defaults; right keyboard per field; validate on blur, not on every keystroke; errors next to the field; never clear what the user typed.
- **Navigation:** 3–5 bottom tabs on mobile for top-level areas; back always works and keeps scroll position and input.
- **Confirmation and feedback:** every action gives feedback within 100 ms (pressed state, toast, haptic). Use short toasts with "Deshacer" for reversible actions.
- **Permissions:** ask in context ("to add a photo, allow access to your photos"), after a short explanation, with a way forward if denied.
- **Onboarding:** none or very short; teach in place with empty states and hints. No forced account.

## 4. Attention and engagement, ethically

Good engagement: the user comes back because the app saves them time or makes them feel capable.

**Do:**
- Make progress and achievements visible when they reflect real value (e.g. "Ya tienes 10 recetas guardadas").
- Offer reminders the user chooses, with clear frequency and an easy off switch.
- Personalize from what the user did in the app, and say why something is suggested.
- Close loops: after a task, offer the natural next step (menu → grocery list).
- Delight in small doses: a pleasant animation on success, friendly copy, a good empty-state illustration.

**Never (dark patterns):**
- Confirm-shaming ("No, prefiero comer mal"), guilt or fear copy.
- Fake urgency or scarcity, fake countdowns, fake social proof.
- Hidden costs, pre-ticked opt-ins, hard-to-find cancel or delete, roach motels (easy in, hard out).
- Forced sign-up or "nagging" prompts that come back after a no.
- Infinite scroll or autoplay designed only to extend time in the app; streaks that punish missing a day.
- Disguised ads, trick questions, notifications that exist only to pull the user back.
- Collecting data the feature does not need.

Rule of thumb: if the user found out exactly how the feature works, would they feel respected? If not, don't build it.

## 5. Accessibility and friendliness for everyone

Target WCAG 2.2 AA on every platform.

- **Touch targets:** at least 44×44 pt (iOS) / 48×48 dp (Android), with space between them.
- **Screen readers:** every control has a Spanish `accessibilityLabel` (from the translation file), a role and a state (selected, disabled, expanded). Images have a description or are marked decorative. Reading order follows the visual order.
- **Text scaling:** layouts reflow at large font sizes; no fixed-height text containers.
- **Motion:** respect "reduce motion"; no flashing; animations under ~300 ms and never required to understand the screen.
- **Keyboard and focus (web):** everything reachable by keyboard, visible focus ring, no traps.
- **Plain language:** short sentences, common words, "tú" form, verbs on buttons ("Guardar receta", not "OK"). Numbers and units as people say them in Mexico.
- **Older and less technical users:** visible labels (not icon-only), no hidden gestures for key actions, no time limits.
- **One hand:** main actions within thumb reach at the bottom of the screen.
- **Low bandwidth and old devices:** images sized for the screen, fast first load, works offline where the spec says so.

## 6. Screen review checklist

Used by `ux-reviewer`. Each finding cites the guideline section.

1. Purpose: one clear main task and a visible main action. (1)
2. Colors from theme tokens; contrast meets AA in light and dark; no color-only meaning. (2)
3. Flow: tap count for the main task; empty, loading, error and offline states exist; undo for destructive actions. (3)
4. Forms: minimal fields, right keyboards, inline errors, input kept on failure. (3)
5. No dark patterns; reminders and prompts are optional and respectful. (4)
6. Accessibility: labels, roles, states, touch targets, text scaling, reduce motion, keyboard on web. (5)
7. Copy: friendly, plain Mexican Spanish, consistent terms, from translation files. (5)
