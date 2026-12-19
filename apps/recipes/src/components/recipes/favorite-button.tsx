import { FavoriteIcon } from '@/components/recipes/favorite-icon';
import { Button, ButtonText } from '@/components/ui/button';
import { es } from '@/i18n/es';
import { useHasRow } from '@/store/hooks';
import { toggleFavorite } from '@/store/recipes';
import { useAppStore } from '@/store/store-provider';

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
      <FavoriteIcon filled={favorite} size={18} />
      <ButtonText>{favorite ? es.favorites.remove : es.favorites.add}</ButtonText>
    </Button>
  );
}
