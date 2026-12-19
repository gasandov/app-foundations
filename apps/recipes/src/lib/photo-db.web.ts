/**
 * A small IndexedDB store for web photos. Photos don't go in the TinyBase
 * store, which lives in localStorage (about 5 MB) and is rewritten on every
 * change; IndexedDB holds far more and is only touched for the photo itself.
 */
const DB_NAME = 'recipes-photos';
const STORE = 'photos';

let opening: Promise<IDBDatabase> | undefined;

function openDb(): Promise<IDBDatabase> {
  opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      opening = undefined;
      reject(request.error ?? new Error('The photo database could not be opened.'));
    };
  });
  return opening;
}

async function run<T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = action(db.transaction(STORE, mode).objectStore(STORE));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('The photo database failed.'));
  });
}

export async function putPhoto(key: string, photo: Blob): Promise<void> {
  await run('readwrite', (store) => store.put(photo, key));
}

/** The saved photo, or undefined if there is none under this key. */
export async function getPhoto(key: string): Promise<Blob | undefined> {
  const value: unknown = await run('readonly', (store) => store.get(key));
  return value instanceof Blob ? value : undefined;
}

export async function deletePhoto(key: string): Promise<void> {
  await run('readwrite', (store) => store.delete(key));
}
