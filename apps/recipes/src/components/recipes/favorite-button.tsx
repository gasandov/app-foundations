import { Ionicons } from '@expo/vector-icons';

import { Button, ButtonText } from '@/components/ui/button';
import { es } from '@/i18n/es';
import { useHasRow } from '@/store/hooks';
import { toggleFavorite } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

export const FAVORITE_COLOR = '#e11d48';

/** Marks or unmarks a recipe as favorite; the label says what a tap will do. */
export function FavoriteButton({ recipeId }: Readonly<{ recipeId: string }>) {
  const store = useAppStore();
  const favorite = useHasRow('favorites', recipeId);
  return (
    <Button
      variant="outline"
      className="min-h-11 self-start"
      onPress={() => toggleFavorite(store, recipeId)}
    >
      <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={18} color={FAVORITE_COLOR} />
      <ButtonText>{favorite ? es.favorites.remove : es.favorites.add}</ButtonText>
    </Button>
  );
}
