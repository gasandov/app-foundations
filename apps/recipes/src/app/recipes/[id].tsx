import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView } from 'react-native';

import { ServingsStepper } from '@/components/recipes/servings-stepper';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import { ingredientText } from '@/lib/ingredient-text';
import { recipeDetails } from '@/lib/recipe-details';
import { scaleIngredients } from '@/lib/scaling';
import { useRow, useTable } from '@/store/hooks';
import { getRecipe, type Recipe } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

export default function RecipeDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = typeof params.id === 'string' ? params.id : '';
  const store = useAppStore();

  // Subscribe to the rows this screen shows, so it re-renders when they change.
  useRow('recipes', id);
  useTable('recipeIngredients');
  useTable('recipeSteps');
  const recipe = getRecipe(store, id);

  if (recipe === undefined) {
    return (
      <VStack className="flex-1 bg-background p-6">
        <Stack.Screen options={{ title: '' }} />
        <Text>{es.recipeDetail.notFound}</Text>
      </VStack>
    );
  }
  // Keyed by id so the servings reset when another recipe opens.
  return <RecipeDetail key={recipe.id} recipe={recipe} />;
}

function RecipeDetail({ recipe }: Readonly<{ recipe: Recipe }>) {
  const [servings, setServings] = useState(recipe.baseServings);
  const ingredients = scaleIngredients(recipe.ingredients, recipe.baseServings, servings);
  const details = recipeDetails(recipe);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-6 p-6">
      <Stack.Screen options={{ title: recipe.title }} />
      <VStack space="xs">
        <Heading size="2xl" accessibilityRole="header">
          {recipe.title}
        </Heading>
        {details === '' ? null : <Text className="text-muted-foreground">{details}</Text>}
        {recipe.description === '' ? null : <Text>{recipe.description}</Text>}
      </VStack>

      <ServingsStepper servings={servings} onChange={setServings} />

      <VStack space="sm">
        <Heading size="lg" accessibilityRole="header">
          {es.recipeDetail.ingredients}
        </Heading>
        {ingredients.map((line, index) => (
          <HStack key={`${index}-${line.ingredientName}`} space="xs" className="flex-wrap">
            <Text>• {ingredientText(line)}</Text>
            {line.note === '' ? null : <Text className="text-muted-foreground">({line.note})</Text>}
          </HStack>
        ))}
      </VStack>

      <VStack space="sm">
        <Heading size="lg" accessibilityRole="header">
          {es.recipeDetail.steps}
        </Heading>
        {recipe.steps.map((step, index) => (
          <VStack key={`${index}-${step}`} space="xs">
            <Text bold>{es.recipeDetail.stepNumber(index + 1)}</Text>
            <Text>{step}</Text>
          </VStack>
        ))}
      </VStack>
    </ScrollView>
  );
}
