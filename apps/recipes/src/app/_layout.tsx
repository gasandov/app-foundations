import '@/global.css';

import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { es } from '@/i18n/es';
import { StoreProvider } from '@/store/store-provider';

type IconName = ComponentProps<typeof Ionicons>['name'];

function tabIcon(name: IconName) {
  return function TabIcon({ color, size }: { readonly color: ColorValue; readonly size: number }) {
    return (
      <Ionicons name={name} color={typeof color === 'string' ? color : undefined} size={size} />
    );
  };
}

export default function RootLayout() {
  return (
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GluestackUIProvider mode="system">
          <StoreProvider>
            <Tabs screenOptions={{ headerShown: false }}>
              <Tabs.Screen
                name="index"
                options={{ title: es.tabs.recipes, tabBarIcon: tabIcon('book-outline') }}
              />
              <Tabs.Screen
                name="menu"
                options={{ title: es.tabs.menu, tabBarIcon: tabIcon('calendar-outline') }}
              />
              <Tabs.Screen
                name="grocery-list"
                options={{ title: es.tabs.groceryList, tabBarIcon: tabIcon('cart-outline') }}
              />
              <Tabs.Screen
                name="settings"
                options={{ title: es.tabs.settings, tabBarIcon: tabIcon('settings-outline') }}
              />
            </Tabs>
          </StoreProvider>
        </GluestackUIProvider>
      </GestureHandlerRootView>
    </SafeAreaListener>
  );
}
