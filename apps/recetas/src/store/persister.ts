import { openDatabaseSync } from 'expo-sqlite';
import { createExpoSqlitePersister } from 'tinybase/persisters/persister-expo-sqlite/with-schemas';

import type { RecetasStore } from './create-store';

/** Phones: saves the store in an on-device SQLite database. */
export function createRecetasPersister(store: RecetasStore) {
  return createExpoSqlitePersister(store, openDatabaseSync('recetas.db'));
}
