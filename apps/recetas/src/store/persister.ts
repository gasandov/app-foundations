import { openDatabaseSync } from 'expo-sqlite';
import { createExpoSqlitePersister } from 'tinybase/persisters/persister-expo-sqlite/with-schemas';

import type { RecetasStore } from './create-store';

const TABLE_NAME = 'recetas';
const db = openDatabaseSync('recetas.db');

/** Phones: saves the store in an on-device SQLite database. */
export function createRecetasPersister(store: RecetasStore, onError: (error: unknown) => void) {
  return createExpoSqlitePersister(store, db, TABLE_NAME, undefined, onError);
}

/** Whether anything was saved before, so a failed load is not mistaken for a first launch. */
export function hasSavedData(): boolean {
  const table = db.getFirstSync(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?",
    TABLE_NAME,
  );
  return table !== null;
}
