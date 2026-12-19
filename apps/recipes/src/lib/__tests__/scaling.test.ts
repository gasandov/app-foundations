import type { IngredientLine } from '@/store/recipes';

import {
  type Amount,
  readableUnit,
  roundAmount,
  scaleFactor,
  scaleIngredients,
  scaleLine,
} from '../scaling';

function line(overrides: Partial<IngredientLine>): IngredientLine {
  return { quantity: 1, unit: null, ingredientName: 'x', note: '', scalable: true, ...overrides };
}

describe('scaleFactor', () => {
  it('divides chosen servings by base servings', () => {
    expect(scaleFactor(4, 8)).toBe(2);
    expect(scaleFactor(4, 2)).toBe(0.5);
  });

  it.each([
    [0, 4],
    [4, 0],
    [-1, 4],
    [Number.NaN, 4],
    [4, Number.POSITIVE_INFINITY],
  ])('rejects base %s and servings %s', (base, servings) => {
    expect(() => scaleFactor(base, servings)).toThrow();
  });
});

describe('scaleIngredients', () => {
  it('turns 500 g of pasta for 4 into 1 kg for 8 (the spec example)', () => {
    const [pasta] = scaleIngredients([line({ quantity: 500, unit: 'g' })], 4, 8);
    expect(pasta).toMatchObject({ quantity: 1, unit: 'kg' });
  });

  it('leaves "al gusto" lines unchanged', () => {
    const salt = line({ quantity: null, unit: null, ingredientName: 'sal', scalable: false });
    expect(scaleIngredients([salt], 4, 8)).toEqual([salt]);
  });

  it('keeps a non-scalable line with a quantity as it is', () => {
    const pan = line({ quantity: 1, unit: 'piece', scalable: false });
    expect(scaleLine(pan, 3)).toEqual(pan);
  });

  it('scales a mixed recipe line by line', () => {
    const result = scaleIngredients(
      [
        line({ quantity: 1, unit: 'cup' }),
        line({ quantity: 3, unit: 'tbsp' }),
        line({ quantity: 2, unit: null, ingredientName: 'huevo' }),
        line({ quantity: 750, unit: 'ml' }),
      ],
      4,
      6,
    );
    expect(result.map(({ quantity, unit }) => ({ quantity, unit }))).toEqual([
      { quantity: 1.5, unit: 'cup' },
      { quantity: 4.5, unit: 'tbsp' },
      { quantity: 3, unit: null },
      { quantity: 1.15, unit: 'l' },
    ]);
  });

  it('shows 999.6 g as 1 kg, not 1000 g', () => {
    const [result] = scaleIngredients([line({ quantity: 499.8, unit: 'g' })], 1, 2);
    expect(result).toMatchObject({ quantity: 1, unit: 'kg' });
  });

  it('rounds a float-sensitive kg value to the nearest 50 g', () => {
    const [result] = scaleIngredients([line({ quantity: 1.125, unit: 'kg' })], 1, 1);
    expect(result.quantity).toBe(1.15);
  });

  it('keeps the other fields of a line', () => {
    const [result] = scaleIngredients([line({ ingredientName: 'ajo', note: 'picado' })], 2, 4);
    expect(result).toMatchObject({ ingredientName: 'ajo', note: 'picado', scalable: true });
  });
});

const readableCases: [Amount, Amount][] = [
  [
    { quantity: 1500, unit: 'g' },
    { quantity: 1.5, unit: 'kg' },
  ],
  [
    { quantity: 999, unit: 'g' },
    { quantity: 999, unit: 'g' },
  ],
  [
    { quantity: 0.25, unit: 'kg' },
    { quantity: 250, unit: 'g' },
  ],
  [
    { quantity: 2000, unit: 'ml' },
    { quantity: 2, unit: 'l' },
  ],
  [
    { quantity: 0.5, unit: 'l' },
    { quantity: 500, unit: 'ml' },
  ],
  [
    { quantity: 20, unit: 'cup' },
    { quantity: 20, unit: 'cup' },
  ],
  [
    { quantity: 3, unit: null },
    { quantity: 3, unit: null },
  ],
];

describe('readableUnit', () => {
  it.each(readableCases)('%o becomes %o', (amount, expected) => {
    expect(readableUnit(amount)).toEqual(expected);
  });
});

const roundCases: [Amount, number][] = [
  [{ quantity: 333.33, unit: 'g' }, 335],
  [{ quantity: 7.4, unit: 'g' }, 7],
  [{ quantity: 0.3, unit: 'g' }, 1],
  [{ quantity: 1.234, unit: 'kg' }, 1.25],
  [{ quantity: 0.33, unit: 'cup' }, 0.25],
  [{ quantity: 1.4, unit: 'tbsp' }, 1.5],
  [{ quantity: 1.3, unit: 'piece' }, 1.5],
  [{ quantity: 0.1, unit: 'clove' }, 0.5],
  [{ quantity: 2.6, unit: null }, 2.5],
  [{ quantity: 1.4, unit: 'pinch' }, 1],
];

describe('roundAmount', () => {
  it.each(roundCases)('%o rounds to %s', (amount, expected) => {
    expect(roundAmount(amount).quantity).toBe(expected);
  });

  it('rejects a quantity that is not a finite number', () => {
    expect(() => roundAmount({ quantity: Number.NaN, unit: 'g' })).toThrow();
    expect(() => roundAmount({ quantity: Number.POSITIVE_INFINITY, unit: 'g' })).toThrow();
  });

  it('keeps zero as zero', () => {
    expect(roundAmount({ quantity: 0, unit: 'g' }).quantity).toBe(0);
  });
});
