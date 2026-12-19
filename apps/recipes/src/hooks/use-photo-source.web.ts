import { useEffect, useState } from 'react';

import { getPhoto } from '@/lib/photo-db.web';
import { keptPhotoKey } from '@/lib/photo-files';

/**
 * The URI an <Image> can show for a recipe photo. A saved web photo lives in
 * the browser's photo database, so it is read into a temporary blob URL,
 * freed when the photo changes or the screen closes. A photo just picked is
 * already a blob URL. Returns '' while the photo loads or if it is missing.
 */
export function usePhotoSource(uri: string): string {
  const key = keptPhotoKey(uri);
  const [loaded, setLoaded] = useState<Readonly<{ key: string; url: string }>>();

  useEffect(() => {
    if (key === undefined) {
      return undefined;
    }
    let url: string | undefined;
    let cancelled = false;
    getPhoto(key)
      .then((photo) => {
        if (cancelled || photo === undefined) {
          return;
        }
        url = URL.createObjectURL(photo);
        setLoaded({ key, url });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      if (url !== undefined) {
        URL.revokeObjectURL(url);
      }
    };
  }, [key]);

  if (key === undefined) {
    return uri;
  }
  return loaded?.key === key ? loaded.url : '';
}
