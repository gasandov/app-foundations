import { es } from '@/i18n/es';

import type { Amount } from './scaling';

const FRACTIONS: Readonly<Partial<Record<string, string>>> = {
  '0.25': '¼',
  '0.5': '½',
  '0.75': '¾',
};

/**
 * Writes a number the way a Mexican recipe would: quarters and halves as
 * fractions ("1 ½"), anything else with a decimal point ("1.25").
 * Expects an amount already rounded with `roundAmount`, so zero or more.
 */
export function formatQuantity(quantity: number): string {
  const whole = Math.floor(quantity);
  const fraction = FRACTIONS[String(Number((quantity - whole).toFixed(2)))];
  if (fraction === undefined) {
    return String(Number(quantity.toFixed(2)));
  }
  return whole === 0 ? fraction : `${whole} ${fraction}`;
}

/** Metric amounts read better as decimals ("1.25 kg", not "1 ¼ kg"). */
function usesDecimals(unit: Amount['unit']): boolean {
  return unit === 'g' || unit === 'kg' || unit === 'ml' || unit === 'l';
}

/**
 * Formats an amount with its Spanish unit label, singular above 0 up to 1 and
 * plural otherwise: "½ taza", "1 taza", "1 ½ tazas", "500 g". Without a unit only the
 * number is shown ("2"), for lines like "2 huevos".
 */
export function formatAmount({ quantity, unit }: Amount): string {
  const number = usesDecimals(unit)
    ? String(Number(quantity.toFixed(2)))
    : formatQuantity(quantity);
  if (unit === null) {
    return number;
  }
  const label = quantity <= 1 ? es.units[unit].one : es.units[unit].other;
  return `${number} ${label}`;
}
