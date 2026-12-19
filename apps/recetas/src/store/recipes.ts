import { newId } from '@/lib/uuid';

import type { RecetasStore } from './create-store';

export type SourceType = 'manual' | 'instagram' | 'facebook';

export type IngredientLine = {
  /** Null for lines with no amount, such as "sal al gusto". */
  quantity: number | null;
  unit: string;
  ingredientName: string;
  note: string;
  /** False for lines that must not change with servings ("al gusto"). */
  scalable: boolean;
};

export type RecipeInput = {
  title: string;
  description?: string;
  cuisine?: string;
  course?: string;
  baseServings: number;
  prepMinutes?: number | null;
  cookMinutes?: number | null;
  photoUri?: string;
  sourceUrl?: string;
  sourceType?: SourceType;
  ingredients: IngredientLine[];
  steps: string[];
};

export type Recipe = Required<RecipeInput> & {
  id: string;
  createdAt: number;
  updatedAt: number;
};

/** Injected so tests can control ids and time. */
export type Deps = {
  newId: () => string;
  now: () => number;
};

const defaultDeps: Deps = { newId, now: Date.now };

function validate(input: RecipeInput): void {
  if (input.title.trim() === '') {
    throw new Error('Recipe title must not be empty');
  }
  if (!Number.isFinite(input.baseServings) || input.baseServings <= 0) {
    throw new Error('Recipe base servings must be a positive number');
  }
}

function recipeCells(input: RecipeInput) {
  return {
    title: input.title.trim(),
    description: input.description ?? '',
    cuisine: input.cuisine ?? '',
    course: input.course ?? '',
    baseServings: input.baseServings,
    prepMinutes: input.prepMinutes ?? null,
    cookMinutes: input.cookMinutes ?? null,
    photoUri: input.photoUri ?? '',
    sourceUrl: input.sourceUrl ?? '',
    sourceType: input.sourceType ?? 'manual',
  };
}

function childRowIds(
  store: RecetasStore,
  tableId: 'recipeIngredients' | 'recipeSteps' | 'menuItems',
  recipeId: string,
): string[] {
  return store
    .getRowIds(tableId)
    .filter((rowId) => store.getCell(tableId, rowId, 'recipeId') === recipeId);
}

function writeChildren(store: RecetasStore, recipeId: string, input: RecipeInput, deps: Deps) {
  input.ingredients.forEach((line, position) => {
    store.setRow('recipeIngredients', deps.newId(), {
      recipeId,
      position,
      quantity: line.quantity,
      unit: line.unit,
      ingredientName: line.ingredientName.trim(),
      note: line.note,
      scalable: line.scalable,
    });
  });
  input.steps.forEach((text, position) => {
    store.setRow('recipeSteps', deps.newId(), { recipeId, position, text });
  });
}

function deleteChildren(store: RecetasStore, recipeId: string) {
  for (const rowId of childRowIds(store, 'recipeIngredients', recipeId)) {
    store.delRow('recipeIngredients', rowId);
  }
  for (const rowId of childRowIds(store, 'recipeSteps', recipeId)) {
    store.delRow('recipeSteps', rowId);
  }
}

/** Adds a recipe with its ingredients and steps. Returns the new recipe id. */
export function addRecipe(store: RecetasStore, input: RecipeInput, deps: Deps = defaultDeps) {
  validate(input);
  const id = deps.newId();
  const now = deps.now();
  store.transaction(() => {
    store.setRow('recipes', id, { ...recipeCells(input), createdAt: now, updatedAt: now });
    writeChildren(store, id, input, deps);
  });
  return id;
}

/** Reads a recipe with its ingredients and steps in order, or undefined. */
export function getRecipe(store: RecetasStore, id: string): Recipe | undefined {
  if (!store.hasRow('recipes', id)) {
    return undefined;
  }
  const row = store.getRow('recipes', id);
  const ingredients = childRowIds(store, 'recipeIngredients', id)
    .map((rowId) => store.getRow('recipeIngredients', rowId))
    .sort((a, b) => a.position - b.position)
    .map(({ quantity, unit, ingredientName, note, scalable }) => ({
      quantity,
      unit,
      ingredientName,
      note,
      scalable,
    }));
  const steps = childRowIds(store, 'recipeSteps', id)
    .map((rowId) => store.getRow('recipeSteps', rowId))
    .sort((a, b) => a.position - b.position)
    .map((step) => step.text);
  return { id, ...row, ingredients, steps };
}

/** Lists every recipe id, newest first. */
export function listRecipeIds(store: RecetasStore): string[] {
  return store.getSortedRowIds('recipes', 'createdAt', true);
}

/** Replaces a recipe's fields, ingredients and steps. Returns false if it doesn't exist. */
export function updateRecipe(
  store: RecetasStore,
  id: string,
  input: RecipeInput,
  deps: Deps = defaultDeps,
): boolean {
  if (!store.hasRow('recipes', id)) {
    return false;
  }
  validate(input);
  store.transaction(() => {
    store.setPartialRow('recipes', id, { ...recipeCells(input), updatedAt: deps.now() });
    deleteChildren(store, id);
    writeChildren(store, id, input, deps);
  });
  return true;
}

/**
 * Deletes a recipe and everything that points to it: ingredients, steps,
 * its favorite mark and its dishes in weekly menus. Returns false if it
 * doesn't exist.
 */
export function deleteRecipe(store: RecetasStore, id: string): boolean {
  if (!store.hasRow('recipes', id)) {
    return false;
  }
  store.transaction(() => {
    deleteChildren(store, id);
    for (const rowId of childRowIds(store, 'menuItems', id)) {
      store.delRow('menuItems', rowId);
    }
    store.delRow('favorites', id);
    store.delRow('recipes', id);
  });
  return true;
}

export function isFavorite(store: RecetasStore, recipeId: string): boolean {
  return store.hasRow('favorites', recipeId);
}

/** Marks or unmarks a recipe as favorite. Returns the new state. */
export function toggleFavorite(
  store: RecetasStore,
  recipeId: string,
  deps: Deps = defaultDeps,
): boolean {
  if (isFavorite(store, recipeId)) {
    store.delRow('favorites', recipeId);
    return false;
  }
  if (!store.hasRow('recipes', recipeId)) {
    return false;
  }
  store.setRow('favorites', recipeId, { createdAt: deps.now() });
  return true;
}
