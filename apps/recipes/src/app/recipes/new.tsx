import { useRouter } from 'expo-router';
import { useState } from 'react';

import { RecipeForm } from '@/components/recipes/recipe-form';
import { useGoBack } from '@/hooks/use-go-back';
import { emptyDraft } from '@/lib/recipe-draft';
import { addRecipe } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

export default function NewRecipeScreen() {
  const store = useAppStore();
  const router = useRouter();
  const goBack = useGoBack();
  const [initialDraft] = useState(emptyDraft);

  // The title comes from the root layout's options for this route.
  return (
    <RecipeForm
      initialDraft={initialDraft}
      onCancel={goBack}
      onSave={(input) => {
        const id = addRecipe(store, input);
        // Replace, so going back from the new recipe returns to the list, not the form.
        router.replace({ pathname: '/recipes/[id]', params: { id } });
      }}
    />
  );
}
