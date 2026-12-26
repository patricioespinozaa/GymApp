import { Stack } from 'expo-router';

import { AppShell } from '@/shared/ui/app-shell';

export default function RootLayout() {
  return (
    <AppShell>
      <Stack screenOptions={{ headerShown: false }} />
    </AppShell>
  );
}
