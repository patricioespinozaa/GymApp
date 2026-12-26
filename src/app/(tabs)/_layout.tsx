import { Tabs } from 'expo-router/js-tabs';

import { TabBar, type TabItem } from '@/shared/ui/tab-bar';

/** `key` is the name of the file. */
const items: TabItem[] = [
  { key: 'index', label: 'Hoy', icon: 'home' },
  { key: 'routines', label: 'Rutinas', icon: 'routines' },
  { key: 'history', label: 'Historial', icon: 'calendar' },
  { key: 'exercises', label: 'Ejercicios', icon: 'dumbbell' },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigateToTab, insets }) => (
        <TabBar
          items={items}
          current={state.routes[state.index].name}
          onSelect={(key) => navigateToTab(state.routes.find(({ name }) => name === key)!.key)}
          bottomInset={insets.bottom}
        />
      )}
    >
      {items.map(({ key }) => (
        <Tabs.Screen key={key} name={key} />
      ))}
    </Tabs>
  );
}
