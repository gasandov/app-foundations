import { createLocalPersister } from 'tinybase/persisters/persister-browser/with-schemas';

import type { RecetasStore } from './create-store';

/** Web: saves the store in the browser's local storage. */
export function createRecetasPersister(store: RecetasStore) {
  return createLocalPersister(store, 'recetas');
}
