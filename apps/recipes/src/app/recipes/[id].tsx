import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { ScrollView } from 'react-native';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { FavoriteButton } from '@/components/recipes/favorite-button';
import { RecipePhoto } from '@/components/recipes/recipe-photo';
import { ServingsStepper } from '@/components/recipes/servings-stepper';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useGoBack } from '@/hooks/use-go-back';
import { es } from '@/i18n/es';
import { ingredientText } from '@/lib/ingredient-text';
import { removePhoto } from '@/lib/photo-storage';
import { recipeDetails } from '@/lib/recipe-details';
import { scaleIngredients } from '@/lib/scaling';
import { stepServings } from '@/lib/servings';
import { useTable } from '@/store/hooks';
import { deleteRecipe, recipeFromTables, type Recipe } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

export default function RecipeDetailScreen() {
  // `servings` is set when the recipe opens from a menu dish, to show it scaled for that dish.
  const params = useLocalSearchParams<{ id: string; servings?: string }>();
  const id = typeof params.id === 'string' ? params.id : '';
  const startServings = Number(params.servings);
  // Reactive reads: the screen re-renders when these tables change.
  const recipes = useTable('recipes');
  const recipeIngredients = useTable('recipeIngredients');
  const recipeSteps = useTable('recipeSteps');
  const recipe = useMemo(
    () => recipeFromTables(id, { recipes, recipeIngredients, recipeSteps }),
    [id, recipes, recipeIngredients, recipeSteps],
  );

  if (recipe === undefined) {
    return (
      <VStack className="flex-1 bg-background p-6">
        <Stack.Screen options={{ title: '' }} />
        <Text>{es.recipeDetail.notFound}</Text>
      </VStack>
    );
  }
  const initialServings = Number.isFinite(startServings) ? startServings : recipe.baseServings;
  // Keyed so the servings reset when another recipe opens or its base servings change.
  return (
    <RecipeDetail
      key={`${recipe.id}-${recipe.baseServings}-${initialServings}`}
      recipe={recipe}
      initialServings={initialServings}
    />
  );
}

function RecipeDetail({
  recipe,
  initialServings,
}: Readonly<{ recipe: Recipe; initialServings: number }>) {
  const [servings, setServings] = useState(() => stepServings(initialServings, 0));
  const ingredients = scaleIngredients(recipe.ingredients, recipe.baseServings, servings);
  const details = recipeDetails(recipe);
  const store = useAppStore();
  const goBack = useGoBack();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const deleting = useRef(false);
  const actions = es.recipeActions;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-6 p-6">
      <Stack.Screen options={{ title: recipe.title }} />
      <RecipePhoto uri={recipe.photoUri} label={es.recipeDetail.photo(recipe.title)} />
      <VStack space="xs">
        <Heading size="2xl">{recipe.title}</Heading>
        {details === '' ? null : <Text className="text-muted-foreground">{details}</Text>}
        {recipe.description === '' ? null : <Text>{recipe.description}</Text>}
      </VStack>

      <FavoriteButton recipeId={recipe.id} />

      <HStack space="md">
        <Link href={{ pathname: '/recipes/edit/[id]', params: { id: recipe.id } }} asChild>
          <Button
            variant="outline"
            className="min-h-11"
            accessibilityLabel={actions.editLabel(recipe.title)}
          >
            <ButtonText>{actions.edit}</ButtonText>
          </Button>
        </Link>
        <Button
          variant="outline"
          className="min-h-11"
          accessibilityLabel={actions.deleteLabel(recipe.title)}
          onPress={() => setConfirmingDelete(true)}
        >
          <ButtonText>{actions.delete}</ButtonText>
        </Button>
      </HStack>
      <ConfirmDialog
        visible={confirmingDelete}
        title={actions.deleteTitle}
        message={actions.deleteMessage(recipe.title)}
        confirmLabel={actions.deleteConfirm}
        cancelLabel={actions.deleteCancel}
        destructive
        onCancel={() => setConfirmingDelete(false)}
        onConfirm={() => {
          if (deleting.current) {
            return; // A second tap while the dialog closes.
          }
          deleting.current = true;
          setConfirmingDelete(false);
          // Leave first, so the screen doesn't flash "not found" for the deleted recipe.
          goBack();
          deleteRecipe(store, recipe.id);
          removePhoto(recipe.photoUri);
        }}
      />

      <ServingsStepper servings={servings} onChange={setServings} />

      <VStack space="sm">
        <Heading size="lg">{es.recipeDetail.ingredients}</Heading>
        {ingredients.map((line, index) => (
          <HStack key={`${index}-${line.ingredientName}`} space="xs" className="flex-wrap">
            <Text>{es.recipeDetail.ingredientLine(ingredientText(line))}</Text>
            {line.note === '' ? null : (
              <Text className="text-muted-foreground">
                {es.recipeDetail.ingredientNote(line.note)}
              </Text>
            )}
          </HStack>
        ))}
      </VStack>

      <VStack space="sm">
        <Heading size="lg">{es.recipeDetail.steps}</Heading>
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
