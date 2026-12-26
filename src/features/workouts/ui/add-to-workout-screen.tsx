import { router } from 'expo-router';

import { ExercisePicker } from '@/features/exercises';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { EmptyState } from '@/shared/ui/empty-state';
import { Screen } from '@/shared/ui/screen';
import { trySave } from '@/shared/ui/try-save';

import { activeWorkoutId, addToWorkout } from '../data/workout-store';
import { text } from './text';

export function AddToWorkoutScreen({ id }: { id: number }) {
  const db = useDatabase();
  const active = useStored(activeWorkoutId);
  if (active !== id) {
    return (
      <Screen>
        <EmptyState title={text.goneTitle} action={text.back} onAction={router.back} />
      </Screen>
    );
  }
  return (
    <ExercisePicker
      onAdd={(chosen) => {
        if (trySave(() => addToWorkout(db, id, chosen))) router.back();
      }}
    />
  );
}
