import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';

import { createRecetasStore, type RecetasStore } from './create-store';
import { createRecetasPersister } from './persister';
import { addSampleRecipes } from './sample-recipes';

const StoreContext = createContext<RecetasStore | null>(null);

/**
 * Creates the store, loads saved data from the device, then keeps saving
 * every change. Children render only once the saved data is loaded, so no
 * screen ever shows an empty store by mistake.
 */
export function StoreProvider({ children }: Readonly<PropsWithChildren>) {
  const [store] = useState(createRecetasStore);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const persister = createRecetasPersister(store);
    let active = true;
    persister
      .startAutoPersisting()
      .then(() => addSampleRecipes(store))
      .catch((error: unknown) => {
        // Keep the app usable in memory if the device storage fails.
        console.error('Could not load saved data', error);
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
  return <StoreContext value={store}>{children}</StoreContext>;
}

/** The app's store. Use inside StoreProvider. */
export function useRecetasStore(): RecetasStore {
  const store = useContext(StoreContext);
  if (store === null) {
    throw new Error('useRecetasStore must be used inside StoreProvider');
  }
  return store;
}
