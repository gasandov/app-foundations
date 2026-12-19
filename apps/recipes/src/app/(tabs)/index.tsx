import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RecipeListItem } from '@/components/recipes/recipe-list-item';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import { recipeDetails } from '@/lib/recipe-details';
import { searchRecipes } from '@/lib/recipe-search';
import { useTable } from '@/store/hooks';

export default function RecipesScreen() {
  const recipes = useTable('recipes');
  const [query, setQuery] = useState('');

  const results = useMemo(
    () =>
      searchRecipes(
        Object.entries(recipes).map(([id, row]) => ({ id, title: row.title })),
        query,
      ),
    [recipes, query],
  );
  const hasRecipes = Object.keys(recipes).length > 0;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <VStack space="md" className="px-6 pb-2 pt-6">
        <HStack space="md" className="items-center justify-between">
          <Heading size="2xl" accessibilityRole="header">
            {es.recipes.title}
          </Heading>
          <Link href="/recipes/new" asChild>
            <Button className="min-h-11">
              <ButtonText>{es.recipeActions.add}</ButtonText>
            </Button>
          </Link>
        </HStack>
        {hasRecipes ? (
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
        ) : null}
      </VStack>
      {results.length === 0 ? (
        // Rendered outside FlatList: its ListEmptyComponent crashes on web with styled children.
        <Text className="px-6 py-4 text-muted-foreground">
          {hasRecipes ? es.recipes.noResults(query.trim()) : es.recipes.empty(es.recipeActions.add)}
        </Text>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(recipe) => recipe.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => {
            const row = recipes[item.id];
            return (
              <RecipeListItem
                id={item.id}
                title={item.title}
                details={row === undefined ? '' : recipeDetails(row)}
              />
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}
