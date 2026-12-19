import { normalizeForSearch, searchRecipes, type RecipeSummary } from '../recipe-search';

const recipes: RecipeSummary[] = [
  { id: '1', title: 'Sopa de fideo' },
  { id: '2', title: 'Arroz rojo' },
  { id: '3', title: 'Ñoquis con jitomate' },
  { id: '4', title: 'Pasta con jitomate' },
  { id: '5', title: 'Arroz con leche' },
];

function titles(results: readonly RecipeSummary[]) {
  return results.map((recipe) => recipe.title);
}

describe('normalizeForSearch', () => {
  it('lowercases, trims and strips accents', () => {
    expect(normalizeForSearch('  Menú Árabe ')).toBe('menu arabe');
  });
});

describe('searchRecipes', () => {
  it('returns every recipe in Spanish alphabetical order for an empty query', () => {
    expect(titles(searchRecipes(recipes, '  '))).toEqual([
      'Arroz con leche',
      'Arroz rojo',
      'Ñoquis con jitomate',
      'Pasta con jitomate',
      'Sopa de fideo',
    ]);
  });

  it('matches ignoring case and accents', () => {
    expect(titles(searchRecipes(recipes, 'ARROZ'))).toEqual(['Arroz con leche', 'Arroz rojo']);
    expect(titles(searchRecipes(recipes, 'noquis'))).toEqual(['Ñoquis con jitomate']);
  });

  it('needs every word, in any order', () => {
    expect(titles(searchRecipes(recipes, 'jitomate pasta'))).toEqual(['Pasta con jitomate']);
    expect(titles(searchRecipes(recipes, 'arroz jitomate'))).toEqual([]);
  });

  it('matches part of a word', () => {
    expect(titles(searchRecipes(recipes, 'fid'))).toEqual(['Sopa de fideo']);
  });

  it('does not change the input list', () => {
    const copy = [...recipes];
    searchRecipes(recipes, '');
    expect(recipes).toEqual(copy);
  });
});
