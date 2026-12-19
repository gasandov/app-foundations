import { useState } from 'react';
import { Image, View } from 'react-native';

import { PhotoPlaceholder } from '@/components/recipes/recipe-card';
import { usePhotoSource } from '@/hooks/use-photo-source';

type RecipeThumbnailProps = Readonly<{
  recipeId: string;
  /** The recipe's photo URI, or '' for none. */
  photoUri: string;
}>;

/** A small square recipe photo for list rows, or the recipe's placeholder tile. Decorative. */
export function RecipeThumbnail({ recipeId, photoUri }: RecipeThumbnailProps) {
  const source = usePhotoSource(photoUri, 'thumbnail');
  const [failedUri, setFailedUri] = useState<string>();
  const showPhoto = photoUri !== '' && source !== undefined && failedUri !== photoUri;
  return (
    <View
      className="h-14 w-14 overflow-hidden rounded-md bg-muted"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {showPhoto ? (
        <Image
          source={source === '' ? undefined : { uri: source }}
          className="h-full w-full"
          resizeMode="cover"
          onError={() => setFailedUri(photoUri)}
        />
      ) : (
        <PhotoPlaceholder id={recipeId} iconSize={22} />
      )}
    </View>
  );
}
