import { formatAmount, formatQuantity } from '../format-amount';
import type { Amount } from '../scaling';

describe('formatQuantity', () => {
  it.each([
    [1, '1'],
    [0.5, '½'],
    [0.25, '¼'],
    [1.75, '1 ¾'],
    [2.5, '2 ½'],
    [1.2, '1.2'],
    [0, '0'],
    [0.33, '0.33'],
    [0.999, '1'],
  ])('%s is written %s', (quantity, expected) => {
    expect(formatQuantity(quantity)).toBe(expected);
  });
});

const amountCases: [Amount, string][] = [
  [{ quantity: 0.5, unit: 'cup' }, '½ taza'],
  [{ quantity: 1, unit: 'cup' }, '1 taza'],
  [{ quantity: 1.5, unit: 'cup' }, '1 ½ tazas'],
  [{ quantity: 6, unit: 'piece' }, '6 piezas'],
  [{ quantity: 2, unit: 'clove' }, '2 dientes'],
  [{ quantity: 500, unit: 'g' }, '500 g'],
  [{ quantity: 1.25, unit: 'kg' }, '1.25 kg'],
  [{ quantity: 1.5, unit: 'l' }, '1.5 l'],
  [{ quantity: 2, unit: null }, '2'],
  [{ quantity: 0.5, unit: null }, '½'],
];

describe('formatAmount', () => {
  it.each(amountCases)('%o is shown as %s', (amount, expected) => {
    expect(formatAmount(amount)).toBe(expected);
  });
});
