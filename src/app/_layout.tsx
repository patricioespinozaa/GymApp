import { Stack } from 'expo-router';

import { DatabaseProvider } from '@/shared/platform/database-provider';
import { AppShell } from '@/shared/ui/app-shell';
import { ChosenTheme } from '@/shared/ui/chosen-theme';

export default function RootLayout() {
  return (
    <AppShell>
      <DatabaseProvider>
        <ChosenTheme>
          <Stack screenOptions={{ headerShown: false }} />
        </ChosenTheme>
      </DatabaseProvider>
    </AppShell>
  );
}
