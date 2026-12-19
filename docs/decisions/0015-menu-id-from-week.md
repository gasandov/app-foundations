# 0015. Weekly menu ids come from the week

- **Date:** 2026-12-19
- **Status:** Accepted
- **Decided by:** gasandov (owner)

## Context
Every record gets a client-generated UUID ([0008](0008-local-first-optional-sign-in.md), [0009](0009-tinybase-sync.md)). The weekly menu has one menu row per week. If two devices start planning the same week while offline, random ids would give that week two menus once sync is added, and something would have to merge them.

## Options considered
1. **Id made from the week** (`week-YYYY-MM-DD`, the Monday): one menu per week always, so offline devices merge into the same menu row when they sync. Free. It differs from the UUID rule, like `favorites` already does (its row id is the recipe id).
2. **Random UUID, like every other record:** consistent with the rule, but two offline devices can create two menus for the same week that sync can't merge on its own.

## Decision
Option 1. The owner chose "Id from the week (week-2026-12-21)" on 2026-12-19. Only the menu row uses it; dishes (`menuItems`) and every other record keep UUIDs.

## Consequences
- `menuIdForWeek` in `apps/recipes/src/store/menus.ts` builds the id; never create a menu row another way.
- When sync is added, a user's menus are kept apart by user, not by this id, since each user has their own store.
- A menu row stays after its last dish is removed; the grocery list (task 8) should treat a week with no dishes as empty.
