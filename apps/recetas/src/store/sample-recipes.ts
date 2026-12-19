import { sampleRecipes } from '@/i18n/sample-recipes';

import type { RecetasStore } from './create-store';
import { addRecipe, type Deps, type RecipeInput } from './recipes';

/**
 * Adds the sample recipes once, on first launch. A flag in the store keeps
 * them from coming back after the user deletes them. Returns true if added.
 */
export function addSampleRecipes(
  store: RecetasStore,
  recipes: readonly RecipeInput[] = sampleRecipes,
  deps?: Deps,
): boolean {
  if (store.getValue('sampleRecipesAdded')) {
    return false;
  }
  store.transaction(() => {
    for (const recipe of recipes) {
      addRecipe(store, recipe, deps);
    }
    store.setValue('sampleRecipesAdded', true);
  });
  return true;
}
