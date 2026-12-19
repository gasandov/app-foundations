import { type Href, useRouter } from 'expo-router';

/**
 * Goes back one screen, or to `fallback` (the recipe list by default) when
 * there is no history (e.g. a web page opened straight from its address).
 */
export function useGoBack(fallback: Href = '/') {
  const router = useRouter();
  return () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallback);
    }
  };
}
