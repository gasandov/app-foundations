import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

import { FAVORITE_COLOR } from '@/components/recipes/favorite-button';
import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';

type RecipeListItemProps = Readonly<{
  id: string;
  title: string;
  /** e.g. "Mexicana · Guarnición · 35 min"; empty when there is nothing to show. */
  details: string;
  favorite: boolean;
}>;

/** One row in the Recetas list; opens the recipe's detail screen. */
export function RecipeListItem({ id, title, details, favorite }: RecipeListItemProps) {
  return (
    <Link href={{ pathname: '/recipes/[id]', params: { id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={
          favorite ? es.recipes.openFavoriteRecipe(title) : es.recipes.openRecipe(title)
        }
        className="border-b border-border px-6 py-4 active:bg-muted"
      >
        <VStack space="xs">
          <HStack space="sm" className="items-center">
            <Text size="lg" bold className="shrink">
              {title}
            </Text>
            {favorite ? <Ionicons name="heart" size={16} color={FAVORITE_COLOR} /> : null}
          </HStack>
          {details === '' ? null : <Text className="text-muted-foreground">{details}</Text>}
        </VStack>
      </Pressable>
    </Link>
  );
}
