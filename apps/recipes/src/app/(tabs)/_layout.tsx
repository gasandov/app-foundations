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

const TABS: readonly { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: es.tabs.recipes, icon: 'book-outline' },
  { name: 'menu', title: es.tabs.menu, icon: 'calendar-outline' },
  { name: 'grocery-list', title: es.tabs.groceryList, icon: 'cart-outline' },
  { name: 'settings', title: es.tabs.settings, icon: 'settings-outline' },
];

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{ title: tab.title, tabBarIcon: tabIcon(tab.icon) }}
        />
      ))}
    </Tabs>
  );
}
