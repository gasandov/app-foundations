import '@/global.css';

import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { es } from '@/i18n/es';
import { StoreProvider } from '@/store/store-provider';

export default function RootLayout() {
  return (
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GluestackUIProvider mode="system">
          <StoreProvider>
            <Stack screenOptions={{ headerBackTitle: es.tabs.recipes }}>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="recipes/[id]" options={{ title: '' }} />
              <Stack.Screen name="recipes/new" options={{ title: es.recipeForm.newTitle }} />
              <Stack.Screen name="recipes/edit/[id]" options={{ title: es.recipeForm.editTitle }} />
              <Stack.Screen
                name="menu/add"
                options={{ title: es.dishForm.addTitle, headerBackTitle: es.tabs.menu }}
              />
              <Stack.Screen
                name="menu/dish/[id]"
                options={{ title: es.dishForm.editTitle, headerBackTitle: es.tabs.menu }}
              />
            </Stack>
          </StoreProvider>
        </GluestackUIProvider>
      </GestureHandlerRootView>
    </SafeAreaListener>
  );
}
