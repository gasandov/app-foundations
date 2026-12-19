import { keptPhotoFile } from '@/lib/photo-storage';

/**
 * The URI an <Image> can show for a recipe photo: a kept photo's file in the
 * app's photo folder, or the URI itself for a photo just picked.
 */
export function usePhotoSource(uri: string): string {
  return keptPhotoFile(uri)?.uri ?? uri;
}
