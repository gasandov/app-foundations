# Recetas — v1 spec

- **Status:** Draft
- **Owner approval:** pending

## Goal
Let one person (later, many) keep their recipes in one place, plan the week's meals in a few taps, and walk into the store with a complete grocery list. An AI agent, CHEF, can suggest a full week on demand, and recipes can be imported from Instagram and Facebook posts.

## User stories
- As a user, I can add, edit and delete recipes, each with ingredients, steps, cuisine, course and the number of servings the quantities make.
- As a user, I can filter recipes by cuisine, ingredient, course and favorites, and search by name.
- As a user, I can mark recipes as favorites and see them in one list.
- As a user, I can build a weekly menu with as many dishes as I want, including sides and desserts, choosing the servings for each.
- As a user, I see every recipe in the menu with quantities scaled to the servings I chose.
- As a user, I get a grocery list for the week that adds up the same ingredient across dishes, and I can tick items off while shopping.
- As a user, I can ask CHEF to generate a weekly menu, review it, swap dishes, and save it.
- As a user, I can ask CHEF any cooking question.
- As a user, I can share an Instagram or Facebook post or reel to the app and get a draft recipe to review, or be told to enter it by hand.

## Screens and flows
Spanish titles as they will appear (final wording reviewed by `spanish-ui-checker`).

| Screen | Main actions |
|---|---|
| **Recetas** | List, search, filters (Cocina, Ingrediente, Tiempo, Favoritas), add button |
| **Detalle de receta** | Ingredients scaled to chosen servings (selector "Porciones"), steps, favorite, edit, delete, add to menu |
| **Nueva receta / Editar receta** | Title, cuisine, course, base servings, ingredients (quantity, unit, name, note), steps, photo, source link |
| **Favoritas** | Favorite recipes |
| **Menú semanal** | Week view by day and meal; add dish with servings and course (plato fuerte, guarnición, postre, …); "Generar con CHEF" |
| **Lista de compras** | Ingredients for the week, grouped by store section, with totals; tick off; add extra items |
| **CHEF** | Chat with CHEF; generate a week with preferences (cuisines, days, servings, restrictions) |
| **Importar receta** | Paste or share a link; progress (descripción → comentarios → audio); draft for review or "Captura la receta manualmente" |
| **Cuenta** | Sign in, sign out, preferences |

## Data
All records carry `user_id` so sharing with other users later needs no migration.

- **recipe**: id, user_id, title, description, cuisine, course, base_servings, prep_minutes, cook_minutes, steps (ordered list), photo (R2 key), source_url, source_type (manual | instagram | facebook), created_at, updated_at.
- **recipe_ingredient**: recipe_id, position, quantity (nullable), unit, ingredient_name, note, scalable (false for "al gusto").
- **ingredient**: canonical name, store section; used to merge the grocery list and power the ingredient filter.
- **favorite**: user_id, recipe_id.
- **menu**: id, user_id, week_start (date), generated_by (user | chef).
- **menu_item**: menu_id, day, meal, course, recipe_id, servings.
- **grocery_item**: menu_id, ingredient, total_quantity, unit, checked, extra (true for items added by hand).
- **import_job**: id, user_id, url, status, step_reached (caption | comments | audio), result recipe_id, error.

## Rules and edge cases
- **Scaling:** factor = chosen servings ÷ base servings (e.g. 500 g pasta makes 4; 8 servings → 1 kg). Non-scalable lines ("sal al gusto") are shown unchanged. Results are rounded to sensible steps per unit (e.g. grams to 5 g, eggs and pieces to whole or half units).
- **Units:** convert within a family (g↔kg, ml↔l) and show the most readable one. Grocery totals add only compatible units; incompatible ones are listed separately.
- **Grocery list:** regenerated when the menu changes; ticked items and extras are kept.
- **CHEF:** suggests a menu using saved recipes first, then new ones; new recipes are saved only if the user accepts them. CHEF answers in Spanish. Daily usage limit per user to control cost.
- **Import order:** 1) post caption, 2) first comments, 3) audio transcription; if none yields ingredients and steps, show "Captura la receta manualmente". The draft is always reviewed by the user before saving.
- **Empty states:** no recipes, empty menu, empty grocery list, CHEF unavailable or daily limit reached, import failed.
- **Offline:** see open decisions.

## Open decisions
Each needs the owner's choice before the part that depends on it is built. I'll bring each one with costs and a recommendation.

1. **Sign-in:** which library or service (e.g. Better Auth on D1, a hosted auth free tier) and which sign-in methods (Google, Apple, email).
2. **CHEF's AI provider and model:** options with monthly cost estimates for personal use (e.g. Claude, Cloudflare Workers AI's free allocation, others).
3. **Audio transcription for imports:** e.g. Cloudflare Workers AI Whisper vs a paid API.
4. **Instagram and Facebook access:** research what Meta's terms and APIs allow for reading another account's caption, comments and video; choose an approach before building imports.
5. **Spanish variant and units:** which regional Spanish (e.g. Mexico) and whether to show cups/spoons alongside grams and millilitres.
6. **Meals per day:** e.g. desayuno, comida, cena, or a free list.
7. **Offline use:** read-only offline (recipes and grocery list) vs online only for v1.

## Out of scope
Nutrition facts, sharing recipes between users, store price lookup or online ordering, any language other than Spanish, publishing to app stores (optional, later).

## Milestones
1. Core app: recipes, filters, favorites, scaling, weekly menu, grocery list (decisions 1, 5, 6, 7).
2. CHEF agent (decision 2).
3. Instagram and Facebook import (decisions 3, 4).

## Tasks
Filled in by `plan-feature` after approval.
