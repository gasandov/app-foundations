import { es } from '@/i18n/es';
import { normalizeForSearch } from '@/lib/recipe-search';

import { DAYS_IN_WEEK } from './week';

/** Meals of a day, in order: breakfast, lunch and dinner. Lunch (comida) is always on. */
export const MEALS = ['breakfast', 'lunch', 'dinner'] as const;
export type Meal = (typeof MEALS)[number];

/**
 * Courses of a meal, in the order they are served. A dish's course is stored
 * as one of these codes; any other text (e.g. from CHEF later) is shown as is,
 * after the known courses.
 */
export const COURSES = ['starter', 'soup', 'main', 'side', 'dessert', 'drink'] as const;
export type Course = (typeof COURSES)[number];

export const DEFAULT_COURSE: Course = 'main';

export function isCourse(value: string): value is Course {
  return COURSES.some((course) => course === value);
}

/** A dish course as users see it: "Plato fuerte" for `main`; any other text as it is. */
export function courseLabel(course: string): string {
  return isCourse(course) ? es.menu.courses[course] : course;
}

/** Words in a recipe's "Tipo de platillo" that point to each course, normalized. */
const COURSE_WORDS: Readonly<Record<Course, readonly string[]>> = {
  starter: ['entrada', 'botana', 'antojito', 'aperitivo', 'ensalada'],
  soup: ['sopa', 'crema', 'caldo', 'consome', 'pozole'],
  main: ['plato fuerte', 'platillo principal', 'principal', 'fuerte'],
  side: ['guarnicion', 'acompanamiento', 'arroz', 'frijoles'],
  dessert: ['postre', 'dulce', 'pastel'],
  drink: ['bebida', 'agua', 'jugo', 'licuado', 'cafe', 'te'],
};

/**
 * The course a recipe most likely fills, from its free-text "Tipo de
 * platillo" ("Guarnición" → side). Plato fuerte when nothing matches.
 */
export function courseForRecipe(recipeCourse: string): Course {
  const text = normalizeForSearch(recipeCourse);
  if (text === '') {
    return DEFAULT_COURSE;
  }
  // Any punctuation separates words too: "Postre/Bebida", "Sopa,".
  const words = text.split(/[^a-z0-9]+/);
  const found = COURSES.find((course) =>
    COURSE_WORDS[course].some((word) =>
      word.includes(' ') ? text.includes(word) : words.includes(word),
    ),
  );
  return found ?? DEFAULT_COURSE;
}

/** Which optional meals the user turned on in Settings. */
export type MealSettings = Readonly<{ showBreakfast: boolean; showDinner: boolean }>;

/** The meals to show: lunch always, breakfast and dinner when turned on or already planned. */
export function visibleMeals(settings: MealSettings, plannedMeals: readonly Meal[]): Meal[] {
  return MEALS.filter(
    (meal) =>
      meal === 'lunch' ||
      plannedMeals.includes(meal) ||
      (meal === 'breakfast' ? settings.showBreakfast : settings.showDinner),
  );
}

/** One planned dish, with what the menu shows of its recipe. */
export type MenuDish = Readonly<{
  id: string;
  day: number;
  meal: Meal;
  course: string;
  servings: number;
  recipeId: string;
  title: string;
  photoUri: string;
}>;

export type PlannedMeal = Readonly<{ meal: Meal; dishes: readonly MenuDish[] }>;
export type PlannedDay = Readonly<{ day: number; meals: readonly PlannedMeal[] }>;

function courseOrder(course: string): number {
  const index = COURSES.findIndex((code) => code === course);
  return index === -1 ? COURSES.length : index;
}

function compareDishes(a: MenuDish, b: MenuDish): number {
  return (
    courseOrder(a.course) - courseOrder(b.course) ||
    a.title.localeCompare(b.title, 'es') ||
    a.id.localeCompare(b.id)
  );
}

/**
 * The week laid out for the menu screen: seven days, each with the visible
 * meals, and each meal's dishes in serving order (entrada, sopa, plato
 * fuerte, guarnición, postre, bebida), then by name.
 */
export function planWeek(dishes: readonly MenuDish[], settings: MealSettings): PlannedDay[] {
  const meals = visibleMeals(
    settings,
    dishes.map((dish) => dish.meal),
  );
  return Array.from({ length: DAYS_IN_WEEK }, (_, day) => ({
    day,
    meals: meals.map((meal) => ({
      meal,
      dishes: dishes.filter((dish) => dish.day === day && dish.meal === meal).sort(compareDishes),
    })),
  }));
}

/**
 * How many days sit side by side on the menu screen for a window `width`
 * points wide: one on phones, two on tablets, three on wide screens.
 */
export function weekColumns(width: number): number {
  if (width >= 1024) {
    return 3;
  }
  return width >= 700 ? 2 : 1;
}
