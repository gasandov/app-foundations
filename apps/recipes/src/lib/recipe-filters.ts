import { normalizeForSearch } from '@/lib/recipe-search';

/** Upper limits of the "Tiempo" filter, in total minutes (preparation plus cooking). */
export const TIME_LIMITS = [15, 30, 60] as const;

export type TimeLimit = (typeof TIME_LIMITS)[number];

/** What the Recetas list can be filtered by. Empty or null means "any". */
export type RecipeFilters = Readonly<{
  cuisine: string | null;
  course: string | null;
  /** Free text matched against ingredient names; every word must match one ingredient. */
  ingredient: string;
  maxMinutes: TimeLimit | null;
  favoritesOnly: boolean;
}>;

export const NO_FILTERS: RecipeFilters = {
  cuisine: null,
  course: null,
  ingredient: '',
  maxMinutes: null,
  favoritesOnly: false,
};

export type FilterableRecipe = Readonly<{
  id: string;
  title: string;
  cuisine: string;
  course: string;
  /** Preparation plus cooking time, or null when the recipe has neither. */
  totalMinutes: number | null;
  ingredientNames: readonly string[];
  favorite: boolean;
}>;

/** Total minutes of a recipe, or null when neither time is known. */
export function totalMinutes(prepMinutes: number | null, cookMinutes: number | null) {
  if (prepMinutes === null && cookMinutes === null) {
    return null;
  }
  return (prepMinutes ?? 0) + (cookMinutes ?? 0);
}

function sameText(a: string, b: string) {
  return normalizeForSearch(a) === normalizeForSearch(b);
}

function matchesIngredient(ingredientNames: readonly string[], query: string) {
  const words = normalizeForSearch(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return true;
  }
  const names = ingredientNames.map(normalizeForSearch);
  // All words in one ingredient, so "chile ancho" doesn't match "chile poblano" + "pan ancho".
  return names.some((name) => words.every((word) => name.includes(word)));
}

function matchesFilters(recipe: FilterableRecipe, filters: RecipeFilters) {
  if (filters.favoritesOnly && !recipe.favorite) {
    return false;
  }
  if (filters.cuisine !== null && !sameText(recipe.cuisine, filters.cuisine)) {
    return false;
  }
  if (filters.course !== null && !sameText(recipe.course, filters.course)) {
    return false;
  }
  if (
    filters.maxMinutes !== null &&
    (recipe.totalMinutes === null || recipe.totalMinutes > filters.maxMinutes)
  ) {
    return false;
  }
  return matchesIngredient(recipe.ingredientNames, filters.ingredient);
}

/** Recipes that pass every active filter, in their original order. */
export function filterRecipes<T extends FilterableRecipe>(
  recipes: readonly T[],
  filters: RecipeFilters,
): readonly T[] {
  return recipes.filter((recipe) => matchesFilters(recipe, filters));
}

/** How many filters are on, for the "Filtros (2)" label. */
export function activeFilterCount(filters: RecipeFilters) {
  return [
    filters.cuisine !== null,
    filters.course !== null,
    normalizeForSearch(filters.ingredient) !== '',
    filters.maxMinutes !== null,
    filters.favoritesOnly,
  ].filter(Boolean).length;
}

const collator = new Intl.Collator('es', { sensitivity: 'base' });

/**
 * The distinct non-empty values of a text field, for the Cocina and Tipo de
 * platillo chips. Values that differ only in case, accents or spaces count
 * once, keeping the first spelling found; sorted in Spanish order.
 */
export function distinctValues(values: readonly string[]): readonly string[] {
  const byKey = new Map<string, string>();
  for (const value of values) {
    const trimmed = value.trim();
    const key = normalizeForSearch(trimmed);
    if (key !== '' && !byKey.has(key)) {
      byKey.set(key, trimmed);
    }
  }
  return [...byKey.values()].sort((a, b) => collator.compare(a, b));
}
