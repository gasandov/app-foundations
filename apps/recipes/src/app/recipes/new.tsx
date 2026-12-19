import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';

import { RecipeForm } from '@/components/recipes/recipe-form';
import { useGoBack } from '@/hooks/use-go-back';
import { es } from '@/i18n/es';
import { emptyDraft } from '@/lib/recipe-draft';
import { addRecipe } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

export default function NewRecipeScreen() {
  const store = useAppStore();
  const router = useRouter();
  const goBack = useGoBack();
  const [initialDraft] = useState(emptyDraft);

  return (
    <>
      <Stack.Screen options={{ title: es.recipeForm.newTitle }} />
      <RecipeForm
        initialDraft={initialDraft}
        onCancel={goBack}
        onSave={(input) => {
          const id = addRecipe(store, input);
          // Replace, so going back from the new recipe returns to the list, not the form.
          router.replace({ pathname: '/recipes/[id]', params: { id } });
        }}
      />
    </>
  );
}
