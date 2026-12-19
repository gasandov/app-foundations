import { es } from '@/i18n/es';

export type RecipeDetailsInput = Readonly<{
  cuisine: string;
  course: string;
  prepMinutes: number | null;
  cookMinutes: number | null;
}>;

/** Short summary under a recipe's title: "Mexicana · Guarnición · 35 min". */
export function recipeDetails({ cuisine, course, prepMinutes, cookMinutes }: RecipeDetailsInput) {
  const totalMinutes = (prepMinutes ?? 0) + (cookMinutes ?? 0);
  const time = totalMinutes > 0 ? es.recipes.minutes(totalMinutes) : '';
  return [cuisine, course, time].filter((part) => part !== '').join(es.recipes.detailsSeparator);
}
