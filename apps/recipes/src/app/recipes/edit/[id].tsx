import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { RecipeForm } from '@/components/recipes/recipe-form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useGoBack } from '@/hooks/use-go-back';
import { es } from '@/i18n/es';
import { draftFromRecipe, keepSavedFields } from '@/lib/recipe-draft';
import { getRecipe, updateRecipe } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

export default function EditRecipeScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = typeof params.id === 'string' ? params.id : '';
  const store = useAppStore();
  const goBack = useGoBack();
  // Read once: the form edits a copy, so changes from elsewhere don't overwrite typing.
  const [saved] = useState(() => getRecipe(store, id));

  if (saved === undefined) {
    return (
      <VStack className="flex-1 bg-background p-6">
        <Stack.Screen options={{ title: es.recipeForm.editTitle }} />
        <Text>{es.recipeDetail.notFound}</Text>
      </VStack>
    );
  }
  return (
    <>
      <Stack.Screen options={{ title: es.recipeForm.editTitle }} />
      <RecipeForm
        initialDraft={draftFromRecipe(saved)}
        onCancel={goBack}
        onSave={(input) => {
          updateRecipe(store, saved.id, keepSavedFields(input, saved));
          goBack();
        }}
      />
    </>
  );
}
