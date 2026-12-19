import { deletePhoto, putPhoto } from './photo-db.web';
import {
  fitWithin,
  KEPT_PHOTO_PREFIX,
  keptPhotoKey,
  needsKeeping,
  PHOTO_MAX_SIDE,
  THUMBNAIL_MAX_SIDE,
  thumbnailKey,
} from './photo-files';
import { newId } from './uuid';

const JPEG_QUALITY = 0.8;

function loadImage(uri: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The photo could not be read.'));
    image.src = uri;
  });
}

function shrink(image: HTMLImageElement, maxSide: number): Promise<Blob> {
  const size = fitWithin(image.naturalWidth, image.naturalHeight, maxSide);
  const canvas = document.createElement('canvas');
  canvas.width = size.width;
  canvas.height = size.height;
  const context = canvas.getContext('2d');
  if (context === null) {
    return Promise.reject(new Error('The browser cannot draw the photo.'));
  }
  context.drawImage(image, 0, 0, size.width, size.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob === null ? reject(new Error('The photo could not be encoded.')) : resolve(blob),
      'image/jpeg',
      JPEG_QUALITY,
    );
  });
}

/**
 * Keeps a picked photo for good. On web the picker hands back a blob URL that
 * dies with the page, so the photo is shrunk to a JPEG and saved in the
 * browser's photo database. Returns the URI to save with the recipe
 * ("photo:<key>"); see `needsKeeping` for URIs that come back unchanged.
 */
export async function keepPhoto(uri: string): Promise<string> {
  if (!needsKeeping(uri)) {
    return uri;
  }
  const image = await loadImage(uri);
  const photo = await shrink(image, PHOTO_MAX_SIDE);
  const thumbnail = await shrink(image, THUMBNAIL_MAX_SIDE);
  const key = newId();
  // The thumbnail goes first: a photo is only kept once both are in place.
  try {
    await putPhoto(thumbnailKey(key), thumbnail);
    await putPhoto(key, photo);
  } catch (error) {
    removePhoto(`${KEPT_PHOTO_PREFIX}${key}`); // Leave no half-kept photo behind.
    throw error;
  }
  return `${KEPT_PHOTO_PREFIX}${key}`;
}

/** Deletes a kept photo and its thumbnail, once no recipe uses them. A failure only leaves strays. */
export function removePhoto(uri: string): void {
  const key = keptPhotoKey(uri);
  if (key !== undefined) {
    deletePhoto(key).catch(() => undefined);
    deletePhoto(thumbnailKey(key)).catch(() => undefined);
  }
}

/** Frees a photo just picked (a blob URL) once the form no longer shows it. */
export function releasePickedPhoto(uri: string): void {
  if (uri.startsWith('blob:')) {
    URL.revokeObjectURL(uri);
  }
}
