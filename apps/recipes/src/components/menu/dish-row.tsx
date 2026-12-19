import { Link } from 'expo-router';
import { View } from 'react-native';

import { RecipeThumbnail } from '@/components/menu/recipe-thumbnail';
import { ThemedIonicons } from '@/components/themed-icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { es } from '@/i18n/es';
import { courseLabel, type MenuDish } from '@/lib/menu';

/** One planned dish: photo, name, course and servings; opens the dish to change or remove it. */
export function DishRow({ dish }: Readonly<{ dish: MenuDish }>) {
  const details = es.menu.dishDetails(
    courseLabel(dish.course),
    es.recipeDetail.servingsValue(dish.servings),
  );
  return (
    <Link href={{ pathname: '/menu/dish/[id]', params: { id: dish.id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={es.menu.editDishLabel(dish.title, details)}
        className="min-h-14 flex-row items-center gap-3 rounded-lg p-1 active:bg-muted/50 web:hover:bg-muted/50 web:focus-visible:ring-2 web:focus-visible:ring-primary"
      >
        <RecipeThumbnail recipeId={dish.recipeId} photoUri={dish.photoUri} />
        <View className="flex-1 gap-0.5">
          <Text bold className="line-clamp-2 leading-snug">
            {dish.title}
          </Text>
          <Text size="sm" className="text-muted-foreground">
            {details}
          </Text>
        </View>
        <ThemedIonicons
          name="chevron-forward"
          size={18}
          colorClassName="accent-muted-foreground"
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
      </Pressable>
    </Link>
  );
}
