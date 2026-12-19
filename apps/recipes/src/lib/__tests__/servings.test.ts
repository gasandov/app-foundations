import { MAX_SERVINGS, MIN_SERVINGS, stepServings } from '../servings';

describe('stepServings', () => {
  it('adds and removes servings', () => {
    expect(stepServings(4, 1)).toBe(5);
    expect(stepServings(4, -1)).toBe(3);
  });

  it(`never goes below ${MIN_SERVINGS} or above ${MAX_SERVINGS}`, () => {
    expect(stepServings(1, -1)).toBe(MIN_SERVINGS);
    expect(stepServings(99, 1)).toBe(MAX_SERVINGS);
  });

  it('rounds a fractional base to whole servings', () => {
    expect(stepServings(2.5, 1)).toBe(4);
  });
});
