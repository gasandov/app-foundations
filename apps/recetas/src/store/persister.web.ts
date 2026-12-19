import { createLocalPersister } from 'tinybase/persisters/persister-browser/with-schemas';

import type { RecetasStore } from './create-store';

const STORAGE_KEY = 'recetas';

/** Web: saves the store in the browser's local storage. */
export function createRecetasPersister(store: RecetasStore, onError: (error: unknown) => void) {
  return createLocalPersister(store, STORAGE_KEY, onError);
}

/** Whether anything was saved before, so a failed load is not mistaken for a first launch. */
export function hasSavedData(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
