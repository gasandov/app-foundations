import {
  activeFilterCount,
  distinctChoices,
  emptyReason,
  type FilterableRecipe,
  filterRecipes,
  NO_FILTERS,
  type RecipeFilters,
  totalMinutes,
  withAvailableChoices,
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

  it('filters by cuisine key, matching spellings that differ in case and spaces', () => {
    expect(ids({ cuisine: 'mexicana' })).toEqual(['enchiladas', 'arroz']);
    expect(ids({ cuisine: 'italiana' })).toEqual(['pasta']);
  });

  it('filters by course key, matching spellings with or without accents', () => {
    expect(ids({ course: 'guarnicion' })).toEqual(['arroz']);
    expect(ids({ course: 'plato fuerte' })).toEqual(['enchiladas', 'pasta']);
  });

  it('uses keys from distinctChoices', () => {
    const [italiana, mexicana] = distinctChoices(recipes.map((r) => r.cuisine));
    expect(ids({ cuisine: mexicana?.key ?? null })).toEqual(['enchiladas', 'arroz']);
    expect(ids({ cuisine: italiana?.key ?? null })).toEqual(['pasta']);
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
    expect(ids({ favoritesOnly: true, course: 'plato fuerte', ingredient: 'jitomate' })).toEqual([
      'pasta',
    ]);
    expect(ids({ cuisine: 'mexicana', maxMinutes: 30 })).toEqual(['arroz']);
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

describe('distinctChoices', () => {
  it('drops empty values and gives one key to spellings that differ in case, accents or spaces', () => {
    expect(distinctChoices(['Mexicana', ' mexicana', '', 'Italiana', 'MEXICANA', '  '])).toEqual([
      { key: 'italiana', label: 'Italiana' },
      { key: 'mexicana', label: 'Mexicana' },
    ]);
    expect(distinctChoices(['Guarnición', 'guarnicion'])).toEqual([
      { key: 'guarnicion', label: 'Guarnición' },
    ]);
  });

  it('keeps the same key when the shown spelling changes', () => {
    expect(distinctChoices(['Guarnicion'])[0]?.key).toBe(distinctChoices(['Guarnición'])[0]?.key);
  });

  it('sorts in Spanish alphabetical order', () => {
    expect(distinctChoices(['Postre', 'Ñoño', 'Entrada', 'Sopa']).map((c) => c.label)).toEqual([
      'Entrada',
      'Ñoño',
      'Postre',
      'Sopa',
    ]);
  });
});

describe('withAvailableChoices', () => {
  const cuisines = distinctChoices(['Mexicana']);
  const courses = distinctChoices(['Postre']);

  it('keeps choices that still exist', () => {
    const filters = {
      ...NO_FILTERS,
      cuisine: 'mexicana',
      course: 'postre',
      maxMinutes: 30 as const,
    };
    expect(withAvailableChoices(filters, cuisines, courses)).toEqual(filters);
  });

  it('drops a cuisine or course no recipe has anymore', () => {
    expect(
      withAvailableChoices(
        { ...NO_FILTERS, cuisine: 'italiana', course: 'sopa', favoritesOnly: true },
        cuisines,
        [],
      ),
    ).toEqual({ ...NO_FILTERS, favoritesOnly: true });
  });
});

describe('emptyReason', () => {
  it('says there are no recipes first', () => {
    expect(emptyReason(false, { ...NO_FILTERS, favoritesOnly: true }, 'sopa')).toBe('noRecipes');
  });

  it('blames the search when no filter is on', () => {
    expect(emptyReason(true, NO_FILTERS, 'sopa')).toBe('noSearchResults');
  });

  it('says there are no favorites when only Favoritas is on and nothing is searched', () => {
    expect(emptyReason(true, { ...NO_FILTERS, favoritesOnly: true }, ' ')).toBe('noFavorites');
  });

  it('blames the filters when nothing is searched', () => {
    expect(emptyReason(true, { ...NO_FILTERS, maxMinutes: 15 }, '')).toBe('noFilterResults');
    expect(emptyReason(true, { ...NO_FILTERS, favoritesOnly: true, maxMinutes: 15 }, '')).toBe(
      'noFilterResults',
    );
  });

  it('blames filters and search together when both are on', () => {
    expect(emptyReason(true, { ...NO_FILTERS, favoritesOnly: true }, 'sopa')).toBe(
      'noFilterAndSearchResults',
    );
  });
});
