import { createRecetasStore } from '../create-store';

describe('createRecetasStore', () => {
  it('fills defaults for cells that are not given', () => {
    const store = createRecetasStore();
    store.setRow('recipes', 'r1', { title: 'Sopa' });
    expect(store.getRow('recipes', 'r1')).toMatchObject({
      title: 'Sopa',
      baseServings: 4,
      prepMinutes: null,
      sourceType: 'manual',
    });
  });

  it('keeps null quantities for "al gusto" lines', () => {
    const store = createRecetasStore();
    store.setRow('recipeIngredients', 'i1', { recipeId: 'r1', quantity: null, scalable: false });
    expect(store.getCell('recipeIngredients', 'i1', 'quantity')).toBeNull();
    expect(store.getCell('recipeIngredients', 'i1', 'scalable')).toBe(false);
  });

  it('stores unit codes and drops unknown units to null', () => {
    const store = createRecetasStore();
    store.setRow('recipeIngredients', 'i1', { recipeId: 'r1', unit: 'cup' });
    expect(store.getCell('recipeIngredients', 'i1', 'unit')).toBe('cup');
    store.setRow('recipeIngredients', 'i2', { recipeId: 'r1' });
    expect(store.getCell('recipeIngredients', 'i2', 'unit')).toBeNull();
  });

  it('starts with the sample recipes flag off', () => {
    expect(createRecetasStore().getValue('sampleRecipesAdded')).toBe(false);
  });

  it('defaults a menu dish to comida', () => {
    const store = createRecetasStore();
    store.setRow('menuItems', 'm1', { menuId: 'w1', recipeId: 'r1' });
    expect(store.getCell('menuItems', 'm1', 'meal')).toBe('lunch');
  });
});
