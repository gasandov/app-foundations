# Recetas — v1 spec

- **Status:** Draft
- **Owner approval:** pending

## Goal
Let one person (later, many) keep their recipes in one place, plan the week's meals in a few taps, and walk into the store with a complete grocery list. An AI agent, CHEF, can suggest a full week on demand, and recipes can be imported from Instagram and Facebook posts.

## User stories
- As a user, I can use the whole app right away, with no sign-up or sign-in. My data stays on my device.
- As a user, I can optionally sign in to sync my recipes, favorites and menus across my devices.
- As a user, I can add, edit and delete recipes, each with ingredients, steps, cuisine, course and the number of servings the quantities make.
- As a user, I can filter recipes by cuisine, ingredient, course and favorites, and search by name.
- As a user, I can mark recipes as favorites and see them in one list.
- As a user, I can build a weekly menu with as many dishes as I want, including sides and desserts, choosing the servings for each.
- As a user, I see every recipe in the menu with quantities scaled to the servings I chose.
- As a user, I get a grocery list for the week that adds up the same ingredient across dishes, and I can tick items off while shopping.
- As a user, I can ask CHEF to generate a weekly menu, review it, swap dishes, and save it.
- As a user, I can ask CHEF any cooking question.
- As a user, I can share an Instagram or Facebook link together with the caption text, a screenshot, or the saved video, and get a draft recipe to review, or be told to enter it by hand.

## Screens and flows
Spanish titles as they will appear (final wording reviewed by `spanish-ui-checker`).

| Screen | Main actions |
|---|---|
| **Recetas** | List, search, filters (Cocina, Ingrediente, Tiempo, Favoritas), add button |
| **Detalle de receta** | Ingredients scaled to chosen servings (selector "Porciones"), steps, favorite, edit, delete, add to menu |
| **Nueva receta / Editar receta** | Title, cuisine, course, base servings, ingredients (quantity, unit, name, note), steps, photo, source link |
| **Favoritas** | Favorite recipes |
| **Menú semanal** | Week view by day; **comida** is the default meal, desayuno and cena can be turned on; add dish with servings and course (plato fuerte, guarnición, postre, …); "Generar con CHEF" |
| **Lista de compras** | Ingredients for the week, grouped by store section, with totals; tick off; add extra items |
| **CHEF** | Chat with CHEF; generate a week with preferences (cuisines, days, servings, restrictions) |
| **Importar receta** | Share or paste a link, then add the caption text, a screenshot or the saved video; draft for review or "Captura la receta manualmente" |
| **Ajustes** | Preferences, CHEF model switch, and an optional "Sincronizar entre dispositivos" section to sign in with Google (Apple later) or sign out |

## Data
**Local-first** ([0008](../decisions/0008-local-first-optional-sign-in.md)): all data lives in a database on the device and the app works fully without an account. Every record has a client-generated UUID and `updated_at`, so it can sync later without conflicts over IDs. `user_id` is empty until the user signs in; on first sign-in, local data is uploaded and linked to the account.

- **recipe**: id, user_id, title, description, cuisine, course, base_servings, prep_minutes, cook_minutes, steps (ordered list), photo (R2 key), source_url, source_type (manual | instagram | facebook), created_at, updated_at.
- **recipe_ingredient**: recipe_id, position, quantity (nullable), unit, ingredient_name, note, scalable (false for "al gusto").
- **ingredient**: canonical name, store section; used to merge the grocery list and power the ingredient filter.
- **favorite**: user_id, recipe_id.
- **menu**: id, user_id, week_start (date), generated_by (user | chef).
- **menu_item**: menu_id, day, meal, course, recipe_id, servings.
- **grocery_item**: menu_id, ingredient, total_quantity, unit, checked, extra (true for items added by hand).
- **import_job**: id, user_id, url, input_type (text | image | video), status, result recipe_id, error. Uploaded screenshots and videos are stored in R2 temporarily and deleted after the import finishes.

## Rules and edge cases
- **Scaling:** factor = chosen servings ÷ base servings (e.g. 500 g pasta makes 4; 8 servings → 1 kg). Non-scalable lines ("sal al gusto") are shown unchanged. Results are rounded to sensible steps per unit (e.g. grams to 5 g, eggs and pieces to whole or half units).
- **Units:** convert within a family (g↔kg, ml↔l) and show the most readable one. Grocery totals add only compatible units; incompatible ones are listed separately.
- **Grocery list:** regenerated when the menu changes; ticked items and extras are kept.
- **CHEF:** suggests a menu using saved recipes first, then new ones; new recipes are saved only if the user accepts them. CHEF answers in Spanish. Daily usage limit per user to control cost. CHEF talks to models through one provider interface with two implementations, Claude Haiku 5.5 and Cloudflare Workers AI, selectable in settings ([0006](../decisions/0006-chef-ai-providers.md)).
- **Import (assisted, [0007](../decisions/0007-assisted-import.md)):** the app never scrapes Instagram or Facebook. The user provides the link plus one of: caption text (pasted), a screenshot (read by the AI model's vision), or the saved video (audio transcribed). The AI turns it into ingredients and steps. If nothing usable comes out, show "Captura la receta manualmente". The draft is always reviewed by the user before saving.
- **Empty states:** no recipes, empty menu, empty grocery list, CHEF unavailable or daily limit reached, import failed.
- **Offline:** online only for v1, except the grocery list, which stays viewable offline.
- **Language and units:** Mexican Spanish (e.g. "jitomate", "comida"). Grams and millilitres are the main units; tazas and cucharadas are kept when a recipe uses them.
- **Sign-in is optional** and only needed to sync across devices. Never block a screen behind sign-in. Better Auth on Cloudflare with Google; Sign in with Apple is added once the owner has an Apple Developer membership ([0005](../decisions/0005-sign-in.md)).
- **AI features without an account:** CHEF and import are open to everyone, no sign-in needed. The server applies a daily limit per device (anonymous device ID generated on first launch) and checks requests with Cloudflare Turnstile (free, invisible bot check). Limit values live in configuration so the owner can change them.
- **Sync:** when signed in, changes sync with D1 in the background; on conflict, the most recent `updated_at` wins per record. Signing out keeps the local data.

## Open decisions
1. **On-device database and sync method:** which library stores data on the phone and web and how it syncs (chosen before the sync milestone).
2. **Audio transcription for video imports:** proposed Cloudflare Workers AI Whisper (free daily allowance covers about 240 audio minutes a day). Waiting for the owner's OK.

Decided on 2026-12-18: sign-in (0005), local-first (0008), AI features open to guests with daily limits, CHEF's AI providers (0006), import approach (0007), Mexican Spanish and units, comida as default meal, online only with offline grocery list.

## Out of scope
Nutrition facts, sharing recipes between users, store price lookup or online ordering, any language other than Spanish, publishing to app stores (optional, later).

## Milestones
1. Core app, on-device only with no account: recipes, filters, favorites, scaling, weekly menu, grocery list.
2. CHEF agent with the provider switch.
3. Optional sign-in (Google) and sync across devices.
4. Assisted import from Instagram and Facebook (needs the transcription decision for videos).
5. Later: Recetas as an MCP connector, so users can plan menus from their own AI assistant (e.g. Claude) using their own subscription. Explore after CHEF works.
6. Later: Sign in with Apple, once the Apple Developer membership exists.

## Tasks
Filled in by `plan-feature` after approval.
