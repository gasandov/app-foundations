import { type ComponentProps, type ReactNode } from 'react';
import { View } from 'react-native';

import { RecipeThumbnail } from '@/components/menu/recipe-thumbnail';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type RecipeRowProps = Readonly<
  ComponentProps<typeof Pressable> & {
    recipeId: string;
    photoUri: string;
    title: string;
    /** A second, muted line; nothing is drawn for ''. */
    details: string;
    /** Drawn at the end of the row, e.g. a chevron. */
    trailing?: ReactNode;
  }
>;

/**
 * A tappable list row with a recipe's thumbnail, title and details. Takes
 * Pressable props, so it also works inside `<Link asChild>`.
 */
export function RecipeRow({
  recipeId,
  photoUri,
  title,
  details,
  trailing,
  ...pressableProps
}: RecipeRowProps) {
  return (
    <Pressable
      {...pressableProps}
      className="min-h-14 flex-row items-center gap-3 rounded-lg p-1 active:bg-muted/50 web:hover:bg-muted/50 web:focus-visible:ring-2 web:focus-visible:ring-primary"
    >
      <RecipeThumbnail recipeId={recipeId} photoUri={photoUri} />
      <View className="flex-1 gap-0.5">
        <Text bold className="line-clamp-2 leading-snug">
          {title}
        </Text>
        {details === '' ? null : (
          <Text size="sm" className="line-clamp-2 text-muted-foreground">
            {details}
          </Text>
        )}
      </View>
      {trailing}
    </Pressable>
  );
}
