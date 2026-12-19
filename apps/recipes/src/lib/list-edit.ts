/** Returns a copy of `list` with the item at `index` replaced. */
export function replaceAt<T>(list: readonly T[], index: number, item: T): T[] {
  return list.map((current, position) => (position === index ? item : current));
}

/**
 * Returns a copy of `list` without the item at `index`. A form list never
 * ends up empty: removing the last item leaves one `blank` item instead.
 */
export function removeAt<T>(list: readonly T[], index: number, blank: T): T[] {
  const rest = list.filter((_, position) => position !== index);
  return rest.length === 0 ? [blank] : rest;
}
