import type { IngredientLine } from '@/store/recipes';

import type { UnitCode } from './units';

export type Amount = {
  quantity: number;
  unit: UnitCode | null;
};

/** How much to multiply a recipe by: chosen servings ÷ base servings. */
export function scaleFactor(baseServings: number, servings: number): number {
  if (!(baseServings > 0) || !(servings > 0)) {
    throw new Error('Servings must be positive numbers');
  }
  return servings / baseServings;
}

/** Metric units that convert into a bigger one at 1000 (g → kg, ml → l). */
const METRIC: Partial<Record<UnitCode, { small: UnitCode; big: UnitCode }>> = {
  g: { small: 'g', big: 'kg' },
  kg: { small: 'g', big: 'kg' },
  ml: { small: 'ml', big: 'l' },
  l: { small: 'ml', big: 'l' },
};

/**
 * Shows metric amounts in the most readable unit: 1000 g or more as kg,
 * less than 1 kg as g (the same for ml and l). Other units stay as they are,
 * so tazas and cucharadas are kept.
 */
export function readableUnit({ quantity, unit }: Amount): Amount {
  const family = unit === null ? undefined : METRIC[unit];
  if (family === undefined) {
    return { quantity, unit };
  }
  const inSmall = unit === family.big ? quantity * 1000 : quantity;
  return inSmall >= 1000
    ? { quantity: inSmall / 1000, unit: family.big }
    : { quantity: inSmall, unit: family.small };
}

function roundTo(value: number, step: number): number {
  return Math.round(value / step) * step;
}

/**
 * Rounds to a sensible step for the unit, never down to zero:
 * - g and ml: whole units below 10, then steps of 5.
 * - kg and l: steps of 0.05 (50 g or 50 ml).
 * - tazas, cucharadas and cucharaditas: quarters.
 * - pieces, cloves, sticks, slices, cans and lines with no unit (e.g. eggs): halves.
 * - pinches: whole.
 */
export function roundAmount({ quantity, unit }: Amount): Amount {
  if (quantity <= 0) {
    return { quantity: 0, unit };
  }
  let step: number;
  switch (unit) {
    case 'g':
    case 'ml':
      step = quantity < 10 ? 1 : 5;
      break;
    case 'kg':
    case 'l':
      step = 0.05;
      break;
    case 'cup':
    case 'tbsp':
    case 'tsp':
      step = 0.25;
      break;
    case 'pinch':
      step = 1;
      break;
    default:
      step = 0.5;
  }
  // Avoid float noise such as 1.2000000000000002.
  const rounded = Number(roundTo(quantity, step).toFixed(2));
  return { quantity: rounded > 0 ? rounded : step, unit };
}

/**
 * Scales one ingredient line by a factor. Lines that don't scale ("sal al
 * gusto") or have no quantity come back unchanged.
 */
export function scaleLine(line: IngredientLine, factor: number): IngredientLine {
  if (!line.scalable || line.quantity === null) {
    return line;
  }
  const scaled = roundAmount(readableUnit({ quantity: line.quantity * factor, unit: line.unit }));
  return { ...line, ...scaled };
}

/** Scales every line of a recipe from its base servings to the chosen servings. */
export function scaleIngredients(
  lines: readonly IngredientLine[],
  baseServings: number,
  servings: number,
): IngredientLine[] {
  const factor = scaleFactor(baseServings, servings);
  return lines.map((line) => scaleLine(line, factor));
}
