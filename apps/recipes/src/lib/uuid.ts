import { randomUUID } from 'expo-crypto';

/** Returns a new random (version 4) UUID for a record id. */
export function newId(): string {
  return randomUUID();
}
