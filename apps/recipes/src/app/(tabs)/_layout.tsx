import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { es } from '@/i18n/es';

type IconName = ComponentProps<typeof Ionicons>['name'];

function tabIcon(name: IconName) {
  return function TabIcon({ color, size }: { readonly color: ColorValue; readonly size: number }) {
    return (
      <Ionicons name={name} color={typeof color === 'string' ? color : undefined} size={size} />
    );
  };
}

export default function TabsLayout() {
  return (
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
  );
}
