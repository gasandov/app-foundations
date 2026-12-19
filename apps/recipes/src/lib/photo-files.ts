/** Longest side, in pixels, of a kept photo: sharp on any phone, yet quick to load. */
export const PHOTO_MAX_SIDE = 1600;

/**
 * The size to draw a photo at so its longest side is at most `maxSide`,
 * keeping its proportions. Photos that already fit keep their size.
 */
export function fitWithin(
  width: number,
  height: number,
  maxSide: number,
): Readonly<{ width: number; height: number }> {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/**
 * Prefix of a photo kept on this device. The rest is its key: a file name in
 * the app's photo folder on phones, an IndexedDB key on web. Only the key is
 * saved, because the full path to the app's folder can change (iOS moves it
 * on app updates and restores).
 */
export const KEPT_PHOTO_PREFIX = 'photo:';

/** The key of a kept photo, or undefined if the URI isn't one. */
export function keptPhotoKey(uri: string): string | undefined {
  return uri.startsWith(KEPT_PHOTO_PREFIX) && uri.length > KEPT_PHOTO_PREFIX.length
    ? uri.slice(KEPT_PHOTO_PREFIX.length)
    : undefined;
}

/**
 * Whether a photo still has to be kept before saving. Kept photos, no photo,
 * and links to the web (such as an imported photo) are saved as they are.
 */
export function needsKeeping(uri: string): boolean {
  return uri !== '' && keptPhotoKey(uri) === undefined && !/^https?:\/\//i.test(uri);
}

/**
 * The kept photo to delete after a recipe is saved with `next` in place of
 * `previous`, or undefined when nothing must go.
 */
export function photoToDelete(previous: string, next: string): string | undefined {
  return previous !== next && keptPhotoKey(previous) !== undefined ? previous : undefined;
}
