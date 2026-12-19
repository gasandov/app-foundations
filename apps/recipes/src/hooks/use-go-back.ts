import { useRouter } from 'expo-router';

/**
 * Goes back one screen, or to the recipe list when there is no history
 * (e.g. a web page opened straight from its address).
 */
export function useGoBack() {
  const router = useRouter();
  return () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };
}
