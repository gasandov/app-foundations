import { gridColumns, PLACEHOLDER_TINTS, placeholderTint } from '../recipe-grid';

describe('gridColumns', () => {
  it('shows two columns on phones', () => {
    expect(gridColumns(320)).toBe(2);
    expect(gridColumns(430)).toBe(2);
    expect(gridColumns(699)).toBe(2);
  });

  it('shows three columns on tablets and narrow windows', () => {
    expect(gridColumns(700)).toBe(3);
    expect(gridColumns(1023)).toBe(3);
  });

  it('shows four columns on wide screens', () => {
    expect(gridColumns(1024)).toBe(4);
    expect(gridColumns(2560)).toBe(4);
  });
});

describe('placeholderTint', () => {
  it('always gives the same recipe the same tint', () => {
    const id = '0b6c2f4e-8a1d-4c3b-9f7e-2d5a6b8c9e01';
    expect(placeholderTint(id)).toBe(placeholderTint(id));
  });

  it('picks a tint from the palette, even for an empty id', () => {
    expect(PLACEHOLDER_TINTS).toContain(placeholderTint(''));
    expect(PLACEHOLDER_TINTS).toContain(placeholderTint('a'));
  });

  it('spreads recipes over several tints', () => {
    const ids = Array.from({ length: 30 }, (_, index) => `recipe-${index}`);
    const used = new Set(ids.map(placeholderTint));
    expect(used.size).toBeGreaterThan(3);
  });
});
