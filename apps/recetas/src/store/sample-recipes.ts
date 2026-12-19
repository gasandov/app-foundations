import { sampleRecipes } from '@/i18n/sample-recipes';

import type { RecetasStore } from './create-store';
import { addRecipe, defaultDeps, type Deps, type RecipeInput } from './recipes';

/**
 * Adds the sample recipes once, on first launch. A flag in the store keeps
 * them from coming back after the user deletes them. Returns true if added.
 */
export function addSampleRecipes(
  store: RecetasStore,
  recipes: readonly RecipeInput[] = sampleRecipes,
  deps: Deps = defaultDeps,
): boolean {
  if (store.getValue('sampleRecipesAdded')) {
    return false;
  }
  // Each sample gets its own timestamp, the first one newest, so the list
  // order stays fixed even though they are all added in the same millisecond.
  const base = deps.now();
  store.transaction(() => {
    recipes.forEach((recipe, index) => {
      addRecipe(store, recipe, { newId: deps.newId, now: () => base + recipes.length - index });
    });
    store.setValue('sampleRecipesAdded', true);
  });
  return true;
}
