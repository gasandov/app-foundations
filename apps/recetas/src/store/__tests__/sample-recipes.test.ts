import { sampleRecipes } from '@/i18n/sample-recipes';

import { createRecetasStore } from '../create-store';
import { deleteRecipe, getRecipe, listRecipeIds } from '../recipes';
import { addSampleRecipes } from '../sample-recipes';
import { testDeps } from './helpers';

describe('addSampleRecipes', () => {
  it('adds every sample recipe on first launch', () => {
    const store = createRecetasStore();
    expect(addSampleRecipes(store, sampleRecipes, testDeps())).toBe(true);
    expect(store.getRowCount('recipes')).toBe(sampleRecipes.length);
    expect(store.getValue('sampleRecipesAdded')).toBe(true);
  });

  it('does not add them again, even after the user deletes them', () => {
    const store = createRecetasStore();
    const deps = testDeps();
    addSampleRecipes(store, sampleRecipes, deps);
    for (const id of listRecipeIds(store)) {
      deleteRecipe(store, id);
    }

    expect(addSampleRecipes(store, sampleRecipes, deps)).toBe(false);
    expect(store.getRowCount('recipes')).toBe(0);
  });

  it('includes the 500 g pasta for 4 servings example from the spec', () => {
    const store = createRecetasStore();
    addSampleRecipes(store, sampleRecipes, testDeps());
    const pasta = listRecipeIds(store)
      .map((id) => getRecipe(store, id))
      .find((recipe) => recipe?.title === 'Pasta con jitomate');

    expect(pasta?.baseServings).toBe(4);
    expect(pasta?.ingredients[0]).toMatchObject({ quantity: 500, unit: 'g' });
  });
});

describe('sampleRecipes', () => {
  it.each(sampleRecipes.map((recipe) => [recipe.title, recipe]))(
    '%s has ingredients, steps and valid servings',
    (_title, recipe) => {
      expect(recipe.ingredients.length).toBeGreaterThan(0);
      expect(recipe.steps.length).toBeGreaterThan(0);
      expect(recipe.baseServings).toBeGreaterThan(0);
      for (const line of recipe.ingredients) {
        // "Al gusto" lines have no amount and must not scale.
        expect(line.quantity === null).toBe(!line.scalable);
      }
    },
  );
});
