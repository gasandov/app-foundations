import {
  activeFilterCount,
  distinctValues,
  type FilterableRecipe,
  filterRecipes,
  NO_FILTERS,
  type RecipeFilters,
  totalMinutes,
} from '../recipe-filters';

function recipe(overrides: Partial<FilterableRecipe> & Pick<FilterableRecipe, 'id'>) {
  return {
    title: overrides.id,
    cuisine: '',
    course: '',
    totalMinutes: null,
    ingredientNames: [],
    favorite: false,
    ...overrides,
  };
}

const recipes: FilterableRecipe[] = [
  recipe({
    id: 'enchiladas',
    cuisine: 'Mexicana',
    course: 'Plato fuerte',
    totalMinutes: 45,
    ingredientNames: ['tortillas', 'chile guajillo', 'pollo deshebrado'],
    favorite: true,
  }),
  recipe({
    id: 'arroz',
    cuisine: 'mexicana ',
    course: 'Guarnición',
    totalMinutes: 30,
    ingredientNames: ['arroz', 'jitomate', 'ajo'],
  }),
  recipe({
    id: 'pasta',
    cuisine: 'Italiana',
    course: 'Plato fuerte',
    totalMinutes: 15,
    ingredientNames: ['pasta', 'jitomate', 'albahaca'],
    favorite: true,
  }),
  recipe({ id: 'flan', course: 'Postre', ingredientNames: ['leche', 'huevo'] }),
];

function ids(filters: Partial<RecipeFilters>) {
  return filterRecipes(recipes, { ...NO_FILTERS, ...filters }).map((r) => r.id);
}

describe('filterRecipes', () => {
  it('returns every recipe, in order, with no filters', () => {
    expect(ids({})).toEqual(['enchiladas', 'arroz', 'pasta', 'flan']);
  });

  it('filters by cuisine ignoring case, accents and spaces', () => {
    expect(ids({ cuisine: 'Mexicana' })).toEqual(['enchiladas', 'arroz']);
    expect(ids({ cuisine: 'ITALIANA' })).toEqual(['pasta']);
  });

  it('filters by course', () => {
    expect(ids({ course: 'guarnicion' })).toEqual(['arroz']);
    expect(ids({ course: 'Plato fuerte' })).toEqual(['enchiladas', 'pasta']);
  });

  it('filters by part of an ingredient name, ignoring accents', () => {
    expect(ids({ ingredient: 'Jitomate' })).toEqual(['arroz', 'pasta']);
    expect(ids({ ingredient: 'guaj' })).toEqual(['enchiladas']);
    expect(ids({ ingredient: '  ' })).toEqual(['enchiladas', 'arroz', 'pasta', 'flan']);
  });

  it('needs every ingredient word to match the same ingredient', () => {
    expect(ids({ ingredient: 'pollo deshebrado' })).toEqual(['enchiladas']);
    expect(ids({ ingredient: 'arroz jitomate' })).toEqual([]);
  });

  it('keeps recipes up to the time limit and leaves out those without a time', () => {
    expect(ids({ maxMinutes: 15 })).toEqual(['pasta']);
    expect(ids({ maxMinutes: 30 })).toEqual(['arroz', 'pasta']);
    expect(ids({ maxMinutes: 60 })).toEqual(['enchiladas', 'arroz', 'pasta']);
  });

  it('shows only favorites', () => {
    expect(ids({ favoritesOnly: true })).toEqual(['enchiladas', 'pasta']);
  });

  it('combines filters', () => {
    expect(ids({ favoritesOnly: true, course: 'Plato fuerte', ingredient: 'jitomate' })).toEqual([
      'pasta',
    ]);
    expect(ids({ cuisine: 'Mexicana', maxMinutes: 30 })).toEqual(['arroz']);
  });
});

describe('totalMinutes', () => {
  it('adds preparation and cooking time', () => {
    expect(totalMinutes(10, 20)).toBe(30);
    expect(totalMinutes(null, 20)).toBe(20);
    expect(totalMinutes(0, null)).toBe(0);
  });

  it('is null when neither time is known', () => {
    expect(totalMinutes(null, null)).toBeNull();
  });
});

describe('activeFilterCount', () => {
  it('counts the filters that are on', () => {
    expect(activeFilterCount(NO_FILTERS)).toBe(0);
    expect(activeFilterCount({ ...NO_FILTERS, ingredient: ' ' })).toBe(0);
    expect(
      activeFilterCount({
        cuisine: 'Mexicana',
        course: 'Postre',
        ingredient: 'leche',
        maxMinutes: 30,
        favoritesOnly: true,
      }),
    ).toBe(5);
  });
});

describe('distinctValues', () => {
  it('drops empty values and duplicates that differ in case, accents or spaces', () => {
    expect(distinctValues(['Mexicana', ' mexicana', '', 'Italiana', 'MEXICANA', '  '])).toEqual([
      'Italiana',
      'Mexicana',
    ]);
    expect(distinctValues(['Guarnición', 'guarnicion'])).toEqual(['Guarnición']);
  });

  it('sorts in Spanish alphabetical order', () => {
    expect(distinctValues(['Postre', 'Ñoño', 'Entrada', 'Sopa'])).toEqual([
      'Entrada',
      'Ñoño',
      'Postre',
      'Sopa',
    ]);
  });
});
