import { es } from '../es';

function collectStrings(value: unknown, path: string[] = []): [string, string][] {
  if (typeof value === 'string') return [[path.join('.'), value]];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => collectStrings(child, [...path, key]));
  }
  return [];
}

describe('Spanish strings', () => {
  const entries = collectStrings(es);

  it('has at least one string', () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it.each(entries)('%s is not empty', (_key, text) => {
    expect(text.trim().length).toBeGreaterThan(0);
  });
});

describe('recipe card label', () => {
  it('adds the details after what the card opens', () => {
    expect(es.recipes.cardLabel('Ver receta «Arroz rojo»', 'Mexicana · 35 min')).toBe(
      'Ver receta «Arroz rojo». Mexicana · 35 min',
    );
  });

  it('is only what the card opens when there are no details', () => {
    expect(es.recipes.cardLabel('Ver receta «Arroz rojo»', '')).toBe('Ver receta «Arroz rojo»');
  });
});
