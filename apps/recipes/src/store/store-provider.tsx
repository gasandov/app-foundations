import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';

import { createAppStore, type AppStore } from './create-store';
import { TinyBaseProvider } from './hooks';
import { createAppPersister, hasSavedData } from './persister';
import { addSampleRecipes } from './sample-recipes';

const StoreContext = createContext<AppStore | null>(null);

/**
 * Creates the store, loads saved data from the device, then keeps saving
 * every change. Children render only once loading has finished, so no
 * screen ever shows an empty store by mistake.
 *
 * If saved data exists but can't be read, the app runs in memory and never
 * saves, so the unreadable data is not overwritten.
 */
export function StoreProvider({ children }: Readonly<PropsWithChildren>) {
  const [store] = useState(createAppStore);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let loading = true;
    let loadFailed = false;
    // On a first launch there is nothing to read, and the load reports that
    // as an error, which is expected.
    const hadSavedData = hasSavedData();
    const persister = createAppPersister(store, (error) => {
      if (loading) {
        loadFailed = true;
      }
      if (hadSavedData || !loading) {
        console.error('Device storage error', error);
      }
    });

    async function start() {
      await persister.load();
      loading = false;
      if (!active) {
        return;
      }
      if (loadFailed && hadSavedData) {
        console.error('Saved data could not be read; changes will not be saved');
        return;
      }
      addSampleRecipes(store);
      await persister.startAutoSave();
    }

    start()
      .catch((error: unknown) => {
        console.error('Could not start device storage', error);
      })
      .finally(() => {
        if (active) {
          setReady(true);
        }
      });

    return () => {
      active = false;
      void persister.destroy();
    };
  }, [store]);

  if (!ready) {
    return null;
  }
  return (
    <StoreContext value={store}>
      <TinyBaseProvider store={store}>{children}</TinyBaseProvider>
    </StoreContext>
  );
}

/** The app's store. Use inside StoreProvider. */
export function useAppStore(): AppStore {
  const store = useContext(StoreContext);
  if (store === null) {
    throw new Error('useAppStore must be used inside StoreProvider');
  }
  return store;
}
