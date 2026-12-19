import { parseQuantity } from '../parse-quantity';

describe('parseQuantity', () => {
  it.each([
    ['2', 2],
    ['0', 0],
    ['1.5', 1.5],
    ['1,5', 1.5],
    ['1/2', 0.5],
    ['1 1/2', 1.5],
    ['  3  ', 3],
    ['½', 0.5],
    ['1 ½', 1.5],
    ['1½', 1.5],
    ['2 ¾', 2.75],
  ])('reads "%s" as %d', (text, expected) => {
    expect(parseQuantity(text)).toBe(expected);
  });

  it.each(['', '   ', 'dos', '-1', '1/0', '1 1/0', '1.', '.5', '1/2/3', '1 2'])(
    'rejects "%s"',
    (text) => {
      expect(parseQuantity(text)).toBeNull();
    },
  );
});
