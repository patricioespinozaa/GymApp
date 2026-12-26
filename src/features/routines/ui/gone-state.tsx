import { router } from 'expo-router';

import { EmptyState } from '@/shared/ui/empty-state';
import { Screen } from '@/shared/ui/screen';

import { text } from './text';

/** What an address shows when its routine or exercise was deleted. */
export function GoneState({ title }: { title: string }) {
  return (
    <Screen>
      <EmptyState title={title} action={text.back} onAction={router.back} />
    </Screen>
  );
}
