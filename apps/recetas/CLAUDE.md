# Recetas

Spanish-language app to store recipes, plan a weekly menu (manually or with the CHEF agent), and get a grocery list. Personal use first; shared with other users later.

- **Platforms:** iOS, Android, web.
- **Frontend:** React Native with Expo ([0003](../../docs/decisions/0003-expo-frontend.md)).
- **Backend:** Cloudflare Workers + D1 + R2 ([0004](../../docs/decisions/0004-cloudflare-backend.md)).
- **Spec:** [docs/specs/recetas-v1.md](../../docs/specs/recetas-v1.md).

## App rules
- UI text is Spanish only (regional variant and units: see the spec's open decisions).
- Quantity scaling and grocery-list aggregation are pure functions with unit tests.
- Every record belongs to a user, even while there is only one user, so sharing later needs no migration.
