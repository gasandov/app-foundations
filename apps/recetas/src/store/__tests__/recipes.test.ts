import { createRecetasStore } from '../create-store';
import {
  addRecipe,
  deleteRecipe,
  getRecipe,
  isFavorite,
  listRecipeIds,
  toggleFavorite,
  updateRecipe,
} from '../recipes';
import { pastaInput, testDeps } from './helpers';

describe('addRecipe and getRecipe', () => {
  it('saves a recipe and reads it back with ingredients and steps in order', () => {
    const store = createRecetasStore();
    const id = addRecipe(store, pastaInput({ cuisine: 'Italiana' }), testDeps());

    expect(getRecipe(store, id)).toEqual({
      id,
      title: 'Pasta con jitomate',
      description: '',
      cuisine: 'Italiana',
      course: '',
      baseServings: 4,
      prepMinutes: null,
      cookMinutes: null,
      photoUri: '',
      sourceUrl: '',
      sourceType: 'manual',
      createdAt: 1001,
      updatedAt: 1001,
      ingredients: pastaInput().ingredients,
      steps: ['Cuece la pasta.', 'Sirve.'],
    });
  });

  it('trims the title', () => {
    const store = createRecetasStore();
    const id = addRecipe(store, pastaInput({ title: '  Sopa  ' }), testDeps());
    expect(getRecipe(store, id)?.title).toBe('Sopa');
  });

  it('rejects an empty title or non-positive servings', () => {
    const store = createRecetasStore();
    expect(() => addRecipe(store, pastaInput({ title: '  ' }))).toThrow();
    expect(() => addRecipe(store, pastaInput({ baseServings: 0 }))).toThrow();
    expect(() => addRecipe(store, pastaInput({ baseServings: Number.NaN }))).toThrow();
    expect(store.getRowCount('recipes')).toBe(0);
  });

  it('returns undefined for an unknown id', () => {
    expect(getRecipe(createRecetasStore(), 'missing')).toBeUndefined();
  });

  it('lists recipes newest first', () => {
    const store = createRecetasStore();
    const deps = testDeps();
    const first = addRecipe(store, pastaInput(), deps);
    const second = addRecipe(store, pastaInput({ title: 'Arroz' }), deps);
    expect(listRecipeIds(store)).toEqual([second, first]);
  });
});

describe('updateRecipe', () => {
  it('replaces fields, ingredients and steps and keeps createdAt', () => {
    const store = createRecetasStore();
    const deps = testDeps();
    const id = addRecipe(store, pastaInput(), deps);

    const updated = updateRecipe(
      store,
      id,
      pastaInput({
        baseServings: 2,
        ingredients: [
          { quantity: 1, unit: 'kg', ingredientName: 'pasta', note: '', scalable: true },
        ],
        steps: ['Nuevo paso.'],
      }),
      deps,
    );

    expect(updated).toBe(true);
    const recipe = getRecipe(store, id);
    expect(recipe?.baseServings).toBe(2);
    expect(recipe?.ingredients).toHaveLength(1);
    expect(recipe?.steps).toEqual(['Nuevo paso.']);
    expect(recipe?.createdAt).toBe(1001);
    expect(recipe?.updatedAt).toBeGreaterThan(1001);
    expect(store.getRowCount('recipeIngredients')).toBe(1);
    expect(store.getRowCount('recipeSteps')).toBe(1);
  });

  it('returns false for an unknown id and adds nothing', () => {
    const store = createRecetasStore();
    expect(updateRecipe(store, 'missing', pastaInput())).toBe(false);
    expect(store.getRowCount('recipes')).toBe(0);
  });
});

describe('deleteRecipe', () => {
  it('removes the recipe and everything that points to it', () => {
    const store = createRecetasStore();
    const deps = testDeps();
    const id = addRecipe(store, pastaInput(), deps);
    const other = addRecipe(store, pastaInput({ title: 'Arroz' }), deps);
    toggleFavorite(store, id, deps);
    store.setRow('menuItems', 'm1', { menuId: 'w1', recipeId: id });
    store.setRow('menuItems', 'm2', { menuId: 'w1', recipeId: other });

    expect(deleteRecipe(store, id)).toBe(true);

    expect(getRecipe(store, id)).toBeUndefined();
    expect(isFavorite(store, id)).toBe(false);
    expect(store.getRowIds('menuItems')).toEqual(['m2']);
    expect(getRecipe(store, other)?.ingredients).toHaveLength(2);
    expect(store.getRowCount('recipeIngredients')).toBe(2);
    expect(store.getRowCount('recipeSteps')).toBe(2);
  });

  it('returns false for an unknown id', () => {
    expect(deleteRecipe(createRecetasStore(), 'missing')).toBe(false);
  });
});

describe('toggleFavorite', () => {
  it('marks and unmarks a recipe', () => {
    const store = createRecetasStore();
    const id = addRecipe(store, pastaInput(), testDeps());

    expect(toggleFavorite(store, id)).toBe(true);
    expect(isFavorite(store, id)).toBe(true);
    expect(toggleFavorite(store, id)).toBe(false);
    expect(isFavorite(store, id)).toBe(false);
  });

  it('does not mark a recipe that does not exist', () => {
    const store = createRecetasStore();
    expect(toggleFavorite(store, 'missing')).toBe(false);
    expect(store.getRowCount('favorites')).toBe(0);
  });
});
