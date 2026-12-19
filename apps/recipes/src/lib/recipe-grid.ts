/** Widest the recipe grid grows; past this, the grid is centered with margins. */
export const GRID_MAX_WIDTH = 1200;

/**
 * How many recipe cards fit in a row for a window `width` points wide: two on
 * phones (the owner's choice), three on tablets and narrow desktop windows,
 * four on wide screens, so cards stay about phone-card size on the web.
 */
export function gridColumns(width: number): number {
  if (width >= 1024) {
    return 4;
  }
  return width >= 700 ? 3 : 2;
}

/**
 * Soft backgrounds for recipes without a photo, each paired with the color of
 * its icon. Warm food tones (tomato, corn, avocado, chili, cacao, lime) that
 * read on both the light and the dark theme.
 */
export const PLACEHOLDER_TINTS = [
  { background: 'rgba(239, 68, 68, 0.16)', icon: '#dc2626' },
  { background: 'rgba(234, 179, 8, 0.18)', icon: '#ca8a04' },
  { background: 'rgba(132, 204, 22, 0.18)', icon: '#65a30d' },
  { background: 'rgba(249, 115, 22, 0.16)', icon: '#ea580c' },
  { background: 'rgba(168, 120, 84, 0.2)', icon: '#a16207' },
  { background: 'rgba(20, 184, 166, 0.16)', icon: '#0d9488' },
] as const;

export type PlaceholderTint = (typeof PLACEHOLDER_TINTS)[number];

/**
 * The tint of a recipe's placeholder, picked from its id so a recipe keeps its
 * color across renders and devices, and neighbors usually differ.
 */
export function placeholderTint(id: string): PlaceholderTint {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) % 1_000_003;
  }
  return PLACEHOLDER_TINTS[hash % PLACEHOLDER_TINTS.length] ?? PLACEHOLDER_TINTS[0];
}
