import { Stack } from 'expo-router';

import { DatabaseProvider } from '@/shared/platform/database-provider';
import { AppShell } from '@/shared/ui/app-shell';

export default function RootLayout() {
  return (
    <AppShell>
      <DatabaseProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </DatabaseProvider>
    </AppShell>
  );
}
