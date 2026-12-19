import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import {
  fitWithin,
  KEPT_PHOTO_PREFIX,
  keptPhotoKey,
  needsKeeping,
  PHOTO_MAX_SIDE,
} from './photo-files';
import { newId } from './uuid';

const JPEG_QUALITY = 0.8;

function photoFolder(): Directory {
  return new Directory(Paths.document, 'photos');
}

/** The file of a kept photo, or undefined if the URI isn't one. */
export function keptPhotoFile(uri: string): File | undefined {
  const key = keptPhotoKey(uri);
  return key === undefined ? undefined : new File(photoFolder(), key);
}

/** Shrinks a photo to PHOTO_MAX_SIDE and saves it as a JPEG in the cache. */
async function shrink(uri: string): Promise<File> {
  const original = await ImageManipulator.manipulate(uri).renderAsync();
  try {
    const resized = await ImageManipulator.manipulate(original)
      .resize(fitWithin(original.width, original.height, PHOTO_MAX_SIDE))
      .renderAsync();
    try {
      const saved = await resized.saveAsync({ format: SaveFormat.JPEG, compress: JPEG_QUALITY });
      return new File(saved.uri);
    } finally {
      resized.release();
    }
  } finally {
    original.release();
  }
}

/**
 * Keeps a picked photo for good. The picker hands back a full-size file in
 * the cache, which the system may clear, so the photo is shrunk to a JPEG and
 * moved into the app's photo folder. Returns the URI to save with the recipe
 * ("photo:<file name>"); see `needsKeeping` for URIs that come back unchanged.
 */
export async function keepPhoto(uri: string): Promise<string> {
  if (!needsKeeping(uri)) {
    return uri;
  }
  const shrunk = await shrink(uri);
  const folder = photoFolder();
  folder.create({ intermediates: true, idempotent: true });
  const name = `${newId()}.jpg`;
  await shrunk.move(new File(folder, name));
  return `${KEPT_PHOTO_PREFIX}${name}`;
}

/** Deletes a kept photo, once no recipe uses it. A failure only leaves a stray file. */
export function removePhoto(uri: string): void {
  try {
    const file = keptPhotoFile(uri);
    if (file?.exists === true) {
      file.delete();
    }
  } catch {
    // Nothing to undo: the recipe no longer points at the file.
  }
}

/** Picked photos are cache files the system clears, so there is nothing to free. */
export function releasePickedPhoto(_uri: string): void {}
