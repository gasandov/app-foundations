export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 99;

/** Adds `step` servings (negative to remove), kept between 1 and 99 whole servings. */
export function stepServings(servings: number, step: number): number {
  return Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, Math.round(servings + step)));
}
