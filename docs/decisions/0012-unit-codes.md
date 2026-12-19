# 0012. Units stored as codes with Spanish labels

- **Date:** 2026-12-19
- **Status:** Accepted
- **Decided by:** owner

## Context
Recipe lines and grocery items carry a unit. Scaling (task 3) and grocery totals (task 8) must know when two units are the same, and the display must use the right Spanish plural ("6 piezas", not "6 pieza").

## Options considered
1. **Unit codes + Spanish labels.** Store a fixed code (`g`, `kg`, `ml`, `l`, `cup`, `tbsp`, `tsp`, `piece`, `clove`, `stick`, `slice`, `can`, `pinch`) and keep the singular and plural labels in `es.ts`. Exact matching and correct plurals, at the cost of a fixed unit list in the form.
2. **Free Spanish words.** Store whatever the user types and guess plurals when showing them. Simpler form, but "taza" and "tazas" wouldn't merge in the grocery list.

## Decision
Option 1, chosen by the owner on the decision card: "Unit codes + Spanish labels".

## Consequences
- `src/lib/units.ts` holds the codes. The TinyBase schema only accepts those codes, or null for lines without a unit ("2 huevos", "sal al gusto").
- `es.units` must have a label for every code; a test checks this.
- Adding a unit means adding a code and its labels. Imported or CHEF-generated recipes must map their units to a code, or use null and put the unit in the note.
