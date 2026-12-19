import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView } from 'react-native';

import { DishForm } from '@/components/menu/dish-form';
import { RecipeThumbnail } from '@/components/menu/recipe-thumbnail';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useGoBack } from '@/hooks/use-go-back';
import { es } from '@/i18n/es';
import { type MenuDish, visibleMeals } from '@/lib/menu';
import { useTable, useValue } from '@/store/hooks';
import { dishFromTables, removeDish, updateDish, type DishPlacement } from '@/store/menus';
import { useAppStore } from '@/store/store-provider';

export default function DishScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = typeof params.id === 'string' ? params.id : '';
  const menuItems = useTable('menuItems');
  const recipes = useTable('recipes');
  const menus = useTable('menus');
  const dish = useMemo(() => dishFromTables(id, { menuItems, recipes }), [id, menuItems, recipes]);
  const weekStart = menus[menuItems[id]?.menuId ?? '']?.weekStart;

  if (dish === undefined || weekStart === undefined) {
    return (
      <VStack className="flex-1 bg-background p-6">
        <Stack.Screen options={{ title: es.dishForm.editTitle }} />
        <Text>{es.dishForm.notFound}</Text>
      </VStack>
    );
  }
  return <DishEditor key={dish.id} dish={dish} weekStart={weekStart} />;
}

function DishEditor({ dish, weekStart }: Readonly<{ dish: MenuDish; weekStart: string }>) {
  const store = useAppStore();
  const goBack = useGoBack('/menu');
  const showBreakfast = useValue('showBreakfast');
  const showDinner = useValue('showDinner');
  const [placement, setPlacement] = useState<DishPlacement>({
    day: dish.day,
    meal: dish.meal,
    course: dish.course,
    servings: dish.servings,
  });
  const strings = es.dishForm;
  const servingsText = es.recipeDetail.servingsValue(placement.servings);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="w-full max-w-2xl self-center gap-6 p-6"
    >
      <Stack.Screen options={{ title: strings.editTitle }} />
      <HStack space="md" className="items-center">
        <RecipeThumbnail recipeId={dish.recipeId} photoUri={dish.photoUri} />
        <Heading size="lg" className="flex-1">
          {dish.title}
        </Heading>
      </HStack>
      <Link
        href={{
          pathname: '/recipes/[id]',
          params: { id: dish.recipeId, servings: String(placement.servings) },
        }}
        asChild
      >
        <Button
          variant="outline"
          className="min-h-11 self-start"
          accessibilityLabel={strings.viewRecipeLabel(dish.title, servingsText)}
        >
          <ButtonText>{strings.viewRecipe}</ButtonText>
        </Button>
      </Link>
      <DishForm
        weekStart={weekStart}
        value={placement}
        meals={visibleMeals({ showBreakfast, showDinner }, [dish.meal, placement.meal])}
        onChange={setPlacement}
      />
      <VStack space="md">
        <Button
          className="min-h-11"
          onPress={() => {
            updateDish(store, dish.id, placement);
            goBack();
          }}
        >
          <ButtonText>{strings.save}</ButtonText>
        </Button>
        <Button variant="outline" className="min-h-11" onPress={goBack}>
          <ButtonText>{strings.cancel}</ButtonText>
        </Button>
        <Button
          variant="outline"
          className="min-h-11"
          onPress={() => {
            // Leave first, so the screen doesn't flash "not found" for the removed dish.
            goBack();
            removeDish(store, dish.id);
          }}
        >
          <ButtonText className="text-destructive">{strings.remove}</ButtonText>
        </Button>
      </VStack>
    </ScrollView>
  );
}
