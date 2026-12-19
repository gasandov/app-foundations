import { es } from '@/i18n/es';
import type { IngredientLine } from '@/store/recipes';

import { formatAmount } from './format-amount';

/**
 * One ingredient line as shown in a recipe, e.g. "500 g de pasta corta",
 * "2 huevos" or "sal". The note ("picado", "al gusto") is shown separately.
 */
export function ingredientText({ quantity, unit, ingredientName }: IngredientLine): string {
  if (quantity === null) {
    return ingredientName;
  }
  const amount = formatAmount({ quantity, unit });
  return unit === null
    ? es.recipeDetail.ingredientCount(amount, ingredientName)
    : es.recipeDetail.ingredientWithUnit(amount, ingredientName);
}
