import { useMemo } from 'react';

import { type PhotoSize } from '@/lib/photo-files';
import { keptPhotoFile, keptThumbnailFile } from '@/lib/photo-storage';

/**
 * The URI an <Image> can show for a recipe photo: a kept photo's file in the
 * app's photo folder, or the URI itself for a photo just picked. With
 * 'thumbnail', the photo's small copy is used when it has one (photos kept
 * before thumbnails existed have none and show at full size). Same type as
 * the web version, which returns undefined for a missing photo; here a
 * missing file shows up as the image's load error instead.
 */
export function usePhotoSource(uri: string, size: PhotoSize = 'full'): string | undefined {
  return useMemo(() => {
    if (size === 'thumbnail') {
      const thumbnail = keptThumbnailFile(uri);
      if (thumbnail?.exists === true) {
        return thumbnail.uri;
      }
    }
    return keptPhotoFile(uri)?.uri ?? uri;
  }, [uri, size]);
}
