const FRACTION_CHARACTERS: Readonly<Record<string, string>> = {
  '¼': ' 1/4',
  '½': ' 1/2',
  '¾': ' 3/4',
};

/**
 * Reads a quantity typed by the user: "2", "1.5", "1,5" (decimal comma),
 * "1/2", "1 1/2", or with fraction characters as the app shows them ("1 ½").
 * Returns null when the text isn't a number of zero or more.
 */
export function parseQuantity(text: string): number | null {
  const value = text
    .replaceAll(/[¼½¾]/g, (character) => FRACTION_CHARACTERS[character] ?? character)
    .replace(',', '.')
    .replaceAll(/\s+/g, ' ')
    .trim();
  if (value === '') {
    return null;
  }
  const mixed = /^(\d+)\s+(\d+)\/(\d+)$/.exec(value);
  if (mixed !== null) {
    return fraction(Number(mixed[2]), Number(mixed[3]), Number(mixed[1]));
  }
  const simple = /^(\d+)\/(\d+)$/.exec(value);
  if (simple !== null) {
    return fraction(Number(simple[1]), Number(simple[2]), 0);
  }
  if (!/^\d+(\.\d+)?$/.test(value)) {
    return null;
  }
  return Number(value);
}

function fraction(numerator: number, denominator: number, whole: number): number | null {
  return denominator === 0 ? null : whole + numerator / denominator;
}
