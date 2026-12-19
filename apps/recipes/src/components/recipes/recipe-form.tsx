import { useMemo, useRef, useState } from 'react';
import { ScrollView, type ScrollViewInstance } from 'react-native';

import { FieldError, FormField } from '@/components/recipes/form-field';
import { IngredientRow } from '@/components/recipes/ingredient-row';
import { PhotoPicker } from '@/components/recipes/photo-picker';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import { removeAt, replaceAt } from '@/lib/list-edit';
import { keepPhoto } from '@/lib/photo-storage';
import {
  emptyIngredient,
  parseDraft,
  type DraftErrors,
  type RecipeDraft,
} from '@/lib/recipe-draft';
import type { RecipeInput } from '@/store/recipes';

type RecipeFormProps = Readonly<{
  initialDraft: RecipeDraft;
  onSave: (input: RecipeInput) => void;
  onCancel: () => void;
}>;

const NO_ERRORS: DraftErrors = { fields: {}, ingredients: {} };

/**
 * Stable React keys for a list of form rows, so removing a row doesn't hand
 * its focus or scroll state to the row after it.
 */
function useRowKeys(initialCount: number) {
  const next = useRef(initialCount);
  const [keys, setKeys] = useState(() => Array.from({ length: initialCount }, (_, i) => i));
  return {
    keys,
    add: () => setKeys((current) => [...current, next.current++]),
    remove: (index: number) => setKeys((current) => removeAt(current, index, next.current++)),
  };
}

/**
 * The Nueva receta / Editar receta form. Errors appear after the first try
 * to save, then update as the user types.
 */
export function RecipeForm({ initialDraft, onSave, onCancel }: RecipeFormProps) {
  const [draft, setDraft] = useState(initialDraft);
  const [triedToSave, setTriedToSave] = useState(false);
  const [photoError, setPhotoError] = useState<string | undefined>();
  const result = useMemo(() => parseDraft(draft), [draft]);
  const showErrors = triedToSave && !result.ok;
  const errors = showErrors ? result.errors : NO_ERRORS;
  const ingredientKeys = useRowKeys(initialDraft.ingredients.length);
  const stepKeys = useRowKeys(initialDraft.steps.length);
  const form = es.recipeForm;
  const scrollView = useRef<ScrollViewInstance>(null);

  function update(changes: Partial<RecipeDraft>) {
    setDraft((current) => ({ ...current, ...changes }));
  }

  // Set while the photo is kept and after the recipe is handed over, so a
  // double tap on Guardar can't save it twice.
  const saving = useRef(false);

  async function save() {
    if (saving.current) {
      return;
    }
    setTriedToSave(true);
    if (result.ok) {
      saving.current = true;
      setPhotoError(undefined);
      try {
        // A photo just picked is only in a temporary place until it is kept.
        const photoUri = await keepPhoto(result.input.photoUri ?? '');
        onSave({ ...result.input, photoUri });
      } catch {
        saving.current = false;
        setPhotoError(form.photoSaveFailed);
      }
    } else if (Object.keys(result.errors.fields).length > 0) {
      // Recipe field errors sit at the top of the form, out of view from the Save button.
      scrollView.current?.scrollTo({ y: 0, animated: true });
    }
  }

  return (
    <ScrollView
      ref={scrollView}
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 p-6"
      keyboardShouldPersistTaps="handled"
    >
      <VStack space="md">
        <FormField
          label={form.title}
          value={draft.title}
          placeholder={form.titlePlaceholder}
          error={errors.fields.title}
          onChangeText={(title) => update({ title })}
        />
        <FormField
          label={form.description}
          value={draft.description}
          multiline
          onChangeText={(description) => update({ description })}
        />
        <HStack space="md">
          <FormField
            className="flex-1"
            label={form.cuisine}
            value={draft.cuisine}
            placeholder={form.cuisinePlaceholder}
            onChangeText={(cuisine) => update({ cuisine })}
          />
          <FormField
            className="flex-1"
            label={form.course}
            value={draft.course}
            placeholder={form.coursePlaceholder}
            onChangeText={(course) => update({ course })}
          />
        </HStack>
        <FormField
          label={form.baseServings}
          value={draft.baseServings}
          hint={form.baseServingsHint}
          keyboardType="number-pad"
          error={errors.fields.baseServings}
          onChangeText={(baseServings) => update({ baseServings })}
        />
        <HStack space="md">
          <FormField
            className="flex-1"
            label={form.prepMinutes}
            value={draft.prepMinutes}
            keyboardType="number-pad"
            error={errors.fields.prepMinutes}
            onChangeText={(prepMinutes) => update({ prepMinutes })}
          />
          <FormField
            className="flex-1"
            label={form.cookMinutes}
            value={draft.cookMinutes}
            keyboardType="number-pad"
            error={errors.fields.cookMinutes}
            onChangeText={(cookMinutes) => update({ cookMinutes })}
          />
        </HStack>
        <FormField
          label={form.sourceUrl}
          value={draft.sourceUrl}
          keyboardType="url"
          error={errors.fields.sourceUrl}
          onChangeText={(sourceUrl) => update({ sourceUrl })}
        />
      </VStack>

      <PhotoPicker
        uri={draft.photoUri}
        error={photoError}
        onChange={(photoUri) => {
          setPhotoError(undefined);
          update({ photoUri });
        }}
      />

      <VStack space="md">
        <Heading size="lg" accessibilityRole="header">
          {form.ingredients}
        </Heading>
        {draft.ingredients.map((row, index) => (
          <IngredientRow
            key={ingredientKeys.keys[index]}
            row={row}
            position={index + 1}
            error={errors.ingredients[index]}
            onChange={(next) => update({ ingredients: replaceAt(draft.ingredients, index, next) })}
            onRemove={() => {
              ingredientKeys.remove(index);
              update({ ingredients: removeAt(draft.ingredients, index, emptyIngredient) });
            }}
          />
        ))}
        <Button
          variant="outline"
          className="min-h-11 self-start"
          onPress={() => {
            ingredientKeys.add();
            update({ ingredients: [...draft.ingredients, emptyIngredient] });
          }}
        >
          <ButtonText>{form.addIngredient}</ButtonText>
        </Button>
      </VStack>

      <VStack space="md">
        <Heading size="lg" accessibilityRole="header">
          {form.steps}
        </Heading>
        {draft.steps.map((step, index) => (
          <HStack key={stepKeys.keys[index]} space="sm" className="items-end">
            <FormField
              className="flex-1"
              label={form.stepLabel(index + 1)}
              value={step}
              multiline
              onChangeText={(text) => update({ steps: replaceAt(draft.steps, index, text) })}
            />
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11"
              accessibilityLabel={form.removeStep(index + 1)}
              onPress={() => {
                stepKeys.remove(index);
                update({ steps: removeAt(draft.steps, index, '') });
              }}
            >
              <ButtonText>{form.remove}</ButtonText>
            </Button>
          </HStack>
        ))}
        <Button
          variant="outline"
          className="min-h-11 self-start"
          onPress={() => {
            stepKeys.add();
            update({ steps: [...draft.steps, ''] });
          }}
        >
          <ButtonText>{form.addStep}</ButtonText>
        </Button>
      </VStack>

      <VStack space="sm">
        <FieldError message={showErrors ? form.fixErrors : photoError} />
        <HStack space="md" className="justify-end">
          <Button variant="outline" className="min-h-11" onPress={onCancel}>
            <ButtonText>{form.cancel}</ButtonText>
          </Button>
          <Button className="min-h-11" onPress={() => void save()}>
            <ButtonText>{form.save}</ButtonText>
          </Button>
        </HStack>
      </VStack>
    </ScrollView>
  );
}
