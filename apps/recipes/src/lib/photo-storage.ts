import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import { fitWithin, isInFolder, PHOTO_MAX_SIDE } from './photo-files';
import { newId } from './uuid';

const JPEG_QUALITY = 0.8;

function photoFolder(): Directory {
  return new Directory(Paths.document, 'photos');
}

/** Shrinks a photo to PHOTO_MAX_SIDE and saves it as a JPEG in the cache. */
async function shrink(uri: string): Promise<string> {
  const original = await ImageManipulator.manipulate(uri).renderAsync();
  try {
    const resized = await ImageManipulator.manipulate(original)
      .resize(fitWithin(original.width, original.height, PHOTO_MAX_SIDE))
      .renderAsync();
    try {
      const saved = await resized.saveAsync({ format: SaveFormat.JPEG, compress: JPEG_QUALITY });
      return saved.uri;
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
 * moved into the app's documents folder. Returns the URI to save with the
 * recipe; a photo already kept, or no photo, comes back unchanged.
 */
export async function keepPhoto(uri: string): Promise<string> {
  const folder = photoFolder();
  if (uri === '' || isInFolder(uri, folder.uri)) {
    return uri;
  }
  const shrunk = new File(await shrink(uri));
  folder.create({ intermediates: true, idempotent: true });
  const kept = new File(folder, `${newId()}.jpg`);
  await shrunk.move(kept);
  return kept.uri;
}

/**
 * Deletes a photo the app kept, once no recipe uses it. URIs outside the
 * app's photo folder are left alone, and a failure only leaves a stray file.
 */
export function removePhoto(uri: string): void {
  if (!isInFolder(uri, photoFolder().uri)) {
    return;
  }
  try {
    const file = new File(uri);
    if (file.exists) {
      file.delete();
    }
  } catch {
    // Nothing to undo: the recipe no longer points at the file.
  }
}
