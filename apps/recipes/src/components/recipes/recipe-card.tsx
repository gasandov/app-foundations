import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Image, View } from 'react-native';

import { FavoriteIcon } from '@/components/recipes/favorite-icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { usePhotoSource } from '@/hooks/use-photo-source';
import { es } from '@/i18n/es';
import { placeholderTint } from '@/lib/recipe-grid';

type RecipeCardProps = Readonly<{
  id: string;
  title: string;
  /** e.g. "Mexicana · Guarnición · 35 min"; empty when there is nothing to show. */
  details: string;
  /** The recipe's photo URI, or '' for none. */
  photoUri: string;
  favorite: boolean;
}>;

/** A recipe without a photo: a soft food-colored tile with a plate icon. */
function PhotoPlaceholder({ id }: Readonly<{ id: string }>) {
  const tint = placeholderTint(id);
  return (
    <View
      className="h-full w-full items-center justify-center"
      style={{ backgroundColor: tint.background }}
    >
      <Ionicons
        name="restaurant-outline"
        size={36}
        color={tint.icon}
        accessibilityElementsHidden
        importantForAccessibility="no"
      />
    </View>
  );
}

/**
 * One card in the recipes grid: the recipe's photo (or a placeholder), its
 * title and details; opens the recipe's detail screen.
 */
export function RecipeCard({ id, title, details, photoUri, favorite }: RecipeCardProps) {
  const source = usePhotoSource(photoUri, 'thumbnail');
  return (
    <Link href={{ pathname: '/recipes/[id]', params: { id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={
          favorite ? es.recipes.openFavoriteRecipe(title) : es.recipes.openRecipe(title)
        }
        className="gap-2 rounded-xl p-1.5 active:bg-muted web:hover:bg-muted"
      >
        <View className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
          {photoUri === '' ? (
            <PhotoPlaceholder id={id} />
          ) : (
            <Image
              // While a web photo loads, the muted frame keeps its space.
              source={source === '' ? undefined : { uri: source }}
              className="h-full w-full"
              resizeMode="cover"
              accessibilityElementsHidden
              importantForAccessibility="no"
            />
          )}
          {favorite ? (
            <View className="absolute right-2 top-2 rounded-full bg-background/90 p-1.5">
              <FavoriteIcon filled size={16} />
            </View>
          ) : null}
        </View>
        <View className="gap-0.5 px-0.5">
          <Text bold className="line-clamp-2 leading-snug">
            {title}
          </Text>
          {details === '' ? null : (
            <Text size="sm" className="line-clamp-1 text-muted-foreground">
              {details}
            </Text>
          )}
        </View>
      </Pressable>
    </Link>
  );
}
