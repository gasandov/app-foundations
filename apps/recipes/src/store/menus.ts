import { type Meal, type MenuDish } from '@/lib/menu';
import { MAX_SERVINGS, MIN_SERVINGS } from '@/lib/servings';
import { DAYS_IN_WEEK, isWeekStart } from '@/lib/week';

import type { Table } from 'tinybase/with-schemas';

import type { AppSchemas, AppStore } from './create-store';
import { defaultDeps, type Deps } from './recipes';

/** Where a dish sits in the week, and how it is served. */
export type DishPlacement = Readonly<{
  day: number;
  meal: Meal;
  course: string;
  servings: number;
}>;

export type NewDish = DishPlacement & Readonly<{ weekStart: string; recipeId: string }>;

/**
 * A week's menu row id. One menu per week, with an id made from the week, so
 * two devices that start the same week offline end up with one menu after
 * they sync instead of two.
 */
export function menuIdForWeek(weekStart: string): string {
  return `week-${weekStart}`;
}

function validatePlacement({ day, servings, course }: DishPlacement): void {
  if (!Number.isInteger(day) || day < 0 || day >= DAYS_IN_WEEK) {
    throw new Error('Dish day must be a whole number from 0 (Monday) to 6 (Sunday)');
  }
  if (!Number.isInteger(servings) || servings < MIN_SERVINGS || servings > MAX_SERVINGS) {
    throw new Error(`Dish servings must be a whole number from ${MIN_SERVINGS} to ${MAX_SERVINGS}`);
  }
  if (course.trim() === '') {
    throw new Error('Dish course must not be empty');
  }
}

/** Adds a recipe to a week's menu, creating the week's menu if needed. Returns the dish id. */
export function addDish(store: AppStore, dish: NewDish, deps: Deps = defaultDeps): string {
  if (!isWeekStart(dish.weekStart)) {
    throw new Error('Menu week must start on a Monday, as YYYY-MM-DD');
  }
  if (!store.hasRow('recipes', dish.recipeId)) {
    throw new Error('Only saved recipes can be added to a menu');
  }
  validatePlacement(dish);
  const menuId = menuIdForWeek(dish.weekStart);
  const id = deps.newId();
  store.transaction(() => {
    if (!store.hasRow('menus', menuId)) {
      store.setRow('menus', menuId, { weekStart: dish.weekStart, generatedBy: 'user' });
    }
    store.setRow('menuItems', id, {
      menuId,
      day: dish.day,
      meal: dish.meal,
      course: dish.course,
      recipeId: dish.recipeId,
      servings: dish.servings,
    });
  });
  return id;
}

/** Moves a dish or changes its course or servings. Returns false if it doesn't exist. */
export function updateDish(store: AppStore, id: string, placement: DishPlacement): boolean {
  if (!store.hasRow('menuItems', id)) {
    return false;
  }
  validatePlacement(placement);
  store.setPartialRow('menuItems', id, { ...placement });
  return true;
}

/** Takes a dish off the menu. Returns false if it doesn't exist. */
export function removeDish(store: AppStore, id: string): boolean {
  if (!store.hasRow('menuItems', id)) {
    return false;
  }
  store.delRow('menuItems', id);
  return true;
}

type AppTables = AppSchemas[0];

/** The tables a week's dishes are read from, as `useTable` returns them. */
export type MenuTables = Readonly<{
  menuItems: Table<AppTables, 'menuItems'>;
  recipes: Table<AppTables, 'recipes'>;
}>;

/** A dish with its recipe's title and photo, or undefined if the dish or its recipe is gone. */
export function dishFromTables(id: string, tables: MenuTables): MenuDish | undefined {
  const item = tables.menuItems[id];
  const recipe = item === undefined ? undefined : tables.recipes[item.recipeId];
  if (item === undefined || recipe === undefined) {
    return undefined;
  }
  return {
    id,
    day: item.day,
    meal: item.meal,
    course: item.course,
    servings: item.servings,
    recipeId: item.recipeId,
    title: recipe.title,
    photoUri: recipe.photoUri,
  };
}

/** Every dish planned for the week that starts on `weekStart`. */
export function weekDishesFromTables(weekStart: string, tables: MenuTables): MenuDish[] {
  const menuId = menuIdForWeek(weekStart);
  return (
    Object.entries(tables.menuItems)
      // A day outside the week (e.g. from a bad sync) has nowhere to show, so it is left out.
      .filter(
        ([, item]) =>
          item.menuId === menuId &&
          Number.isInteger(item.day) &&
          item.day >= 0 &&
          item.day < DAYS_IN_WEEK,
      )
      .map(([id]) => dishFromTables(id, tables))
      .filter((dish) => dish !== undefined)
  );
}
