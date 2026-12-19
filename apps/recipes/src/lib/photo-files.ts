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

/** Whether a photo URI points inside the app's own photo folder. */
export function isInFolder(uri: string, folderUri: string): boolean {
  const folder = folderUri.endsWith('/') ? folderUri : `${folderUri}/`;
  return uri.startsWith(folder) && uri.length > folder.length;
}

/** Prefix of a web photo's URI; the rest is its key in the browser's photo database. */
export const WEB_PHOTO_PREFIX = 'idb:';

/** The database key of a web photo URI, or undefined if the URI isn't one. */
export function webPhotoKey(uri: string): string | undefined {
  return uri.startsWith(WEB_PHOTO_PREFIX) && uri.length > WEB_PHOTO_PREFIX.length
    ? uri.slice(WEB_PHOTO_PREFIX.length)
    : undefined;
}
