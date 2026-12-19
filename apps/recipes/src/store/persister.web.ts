import { createLocalPersister } from 'tinybase/persisters/persister-browser/with-schemas';

import type { AppStore } from './create-store';

const STORAGE_KEY = 'recipes';

/** Web: saves the store in the browser's local storage. */
export function createAppPersister(store: AppStore, onError: (error: unknown) => void) {
  return createLocalPersister(store, STORAGE_KEY, onError);
}

/** Whether anything was saved before, so a failed load is not mistaken for a first launch. */
export function hasSavedData(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
