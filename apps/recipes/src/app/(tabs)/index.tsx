import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RecipeFiltersPanel } from '@/components/recipes/recipe-filters-panel';
import { RecipeCard } from '@/components/recipes/recipe-card';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import { recipeDetails } from '@/lib/recipe-details';
import {
  activeFilterCount,
  distinctChoices,
  emptyReason,
  type EmptyReason,
  filterRecipes,
  NO_FILTERS,
  type RecipeFilters,
  withAvailableChoices,
} from '@/lib/recipe-filters';
import { GRID_MAX_WIDTH, gridColumns } from '@/lib/recipe-grid';
import { searchRecipes } from '@/lib/recipe-search';
import { useTable } from '@/store/hooks';
import { filterableRecipesFromTables } from '@/store/recipes';

// Built once, so the list doesn't see new style objects on every render.
const GRID_CONTENT_STYLE = { maxWidth: GRID_MAX_WIDTH };

/** The message shown when the list is empty, by why it is empty. */
function emptyMessage(reason: EmptyReason, query: string) {
  switch (reason) {
    case 'noRecipes':
      return es.recipes.empty(es.recipeActions.add);
    case 'noSearchResults':
      return es.recipes.noResults(query.trim());
    case 'noFavorites':
      return es.recipeFilters.noFavorites(es.favorites.add);
    case 'noFilterResults':
      return es.recipeFilters.noResults;
    case 'noFilterAndSearchResults':
      return es.recipeFilters.noResultsWithSearch;
  }
}

export default function RecipesScreen() {
  const recipes = useTable('recipes');
  const recipeIngredients = useTable('recipeIngredients');
  const favorites = useTable('favorites');
  const [query, setQuery] = useState('');
  const [chosenFilters, setFilters] = useState<RecipeFilters>(NO_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const { width } = useWindowDimensions();
  const columns = gridColumns(Math.min(width, GRID_MAX_WIDTH));
  const cellStyle = useMemo((): ViewStyle => ({ width: `${100 / columns}%` }), [columns]);

  const all = useMemo(
    () => filterableRecipesFromTables({ recipes, recipeIngredients, favorites }),
    [recipes, recipeIngredients, favorites],
  );
  const cuisines = useMemo(() => distinctChoices(all.map((recipe) => recipe.cuisine)), [all]);
  const courses = useMemo(() => distinctChoices(all.map((recipe) => recipe.course)), [all]);
  // A cuisine or course whose last recipe was edited or deleted no longer filters.
  const filters = useMemo(
    () => withAvailableChoices(chosenFilters, cuisines, courses),
    [chosenFilters, cuisines, courses],
  );
  const results = useMemo(
    () => searchRecipes(filterRecipes(all, filters), query),
    [all, filters, query],
  );
  const hasRecipes = all.length > 0;
  // The favorites chip is separate, so the filters button counts only the others.
  const panelFilterCount = activeFilterCount({ ...filters, favoritesOnly: false });
  const strings = es.recipeFilters;

  function changeFilters(changes: Partial<RecipeFilters>) {
    setFilters({ ...filters, ...changes });
  }

  // The header scrolls with the list, so an open filter panel never squeezes the results.
  const header = (
    <VStack space="md" className="px-1.5 pb-2 pt-6">
      <HStack space="md" className="items-center justify-between">
        <Heading size="2xl">{es.recipes.title}</Heading>
        <Link href="/recipes/new" asChild>
          <Button className="min-h-11">
            <ButtonText>{es.recipeActions.add}</ButtonText>
          </Button>
        </Link>
      </HStack>
      {hasRecipes ? (
        <>
          <Input>
            <InputField
              value={query}
              onChangeText={setQuery}
              placeholder={es.recipes.searchPlaceholder}
              aria-label={es.recipes.searchLabel}
              autoCorrect={false}
              returnKeyType="search"
            />
          </Input>
          <HStack space="sm">
            <Button
              size="sm"
              variant={filters.favoritesOnly ? 'default' : 'outline'}
              className="min-h-11"
              // gluestack's Button reads `role`; it ignores accessibilityRole and forces "button".
              role="checkbox"
              aria-checked={filters.favoritesOnly}
              onPress={() => changeFilters({ favoritesOnly: !filters.favoritesOnly })}
            >
              <ButtonText>{strings.favorites}</ButtonText>
            </Button>
            <Button
              size="sm"
              variant={panelFilterCount > 0 ? 'default' : 'outline'}
              className="min-h-11"
              aria-expanded={showFilters}
              accessibilityHint={showFilters ? strings.hideFilters : strings.showFilters}
              onPress={() => setShowFilters((shown) => !shown)}
            >
              <ButtonText>
                {panelFilterCount > 0
                  ? strings.filtersWithCount(panelFilterCount)
                  : strings.filters}
              </ButtonText>
            </Button>
          </HStack>
          {showFilters ? (
            <RecipeFiltersPanel
              filters={filters}
              cuisines={cuisines}
              courses={courses}
              onChange={changeFilters}
              onClear={() => setFilters(NO_FILTERS)}
            />
          ) : null}
        </>
      ) : null}
      {results.length === 0 ? (
        // Shown in the header, not FlatList's ListEmptyComponent, which crashes on web with styled children.
        <Text className="py-4 text-muted-foreground">
          {emptyMessage(emptyReason(hasRecipes, filters, query), query)}
        </Text>
      ) : null}
    </VStack>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <FlatList
        // A FlatList can't change its column count in place, so a new count remounts it.
        key={`grid-${columns}`}
        data={results}
        numColumns={columns}
        keyExtractor={(recipe) => recipe.id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={header}
        // On wide web windows the grid stops growing and sits in the middle.
        contentContainerClassName="w-full self-center px-4 pb-6"
        contentContainerStyle={GRID_CONTENT_STYLE}
        renderItem={({ item }) => {
          const row = recipes[item.id];
          return (
            // A fixed share of the row, not flex-1, so a lone last card keeps its size.
            <View style={cellStyle}>
              <RecipeCard
                id={item.id}
                title={item.title}
                details={row === undefined ? '' : recipeDetails(row)}
                photoUri={row?.photoUri ?? ''}
                favorite={item.favorite}
              />
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}
