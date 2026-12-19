export type RecipeSummary = Readonly<{
  id: string;
  title: string;
}>;

const collator = new Intl.Collator('es', { sensitivity: 'base' });

/** Lowercases and strips accents, so "Jitomate" matches "jitomate" and "Menú" matches "menu". */
export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replaceAll(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Recipes whose title contains every word of the query, ignoring case and
 * accents, sorted by title in Spanish alphabetical order. An empty query
 * returns every recipe.
 */
export function searchRecipes<T extends RecipeSummary>(
  recipes: readonly T[],
  query: string,
): readonly T[] {
  const words = normalizeForSearch(query).split(/\s+/).filter(Boolean);
  const matches = recipes.filter((recipe) => {
    const title = normalizeForSearch(recipe.title);
    return words.every((word) => title.includes(word));
  });
  return [...matches].sort((a, b) => collator.compare(a.title, b.title));
}
