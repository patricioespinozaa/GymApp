import { router } from 'expo-router';

import { useDatabase, useStored } from '@/shared/platform/stored';
import { Button } from '@/shared/ui/button';
import { trySave } from '@/shared/ui/try-save';

import { activeWorkoutId, startWorkout } from '../data/workout-store';
import { text } from './text';

interface Props {
  /** `null` to train without a routine. */
  routineId: number | null;
}

/** Starts a workout. If there is one in progress, it opens that one and says so. */
export function StartButton({ routineId }: Props) {
  const db = useDatabase();
  const active = useStored(activeWorkoutId);
  const start = () =>
    trySave(() => {
      const id = startWorkout(db, routineId, text.free);
      // "Hoy" stays below, so that going back from a workout always ends there.
      router.dismissTo('/');
      router.push({ pathname: '/workout/[id]', params: { id } });
    });

  if (active !== null) return <Button label={text.resume} onPress={start} />;
  return routineId === null ? (
    <Button label={text.free} kind="secondary" icon="plus" onPress={start} />
  ) : (
    <Button label={text.start} onPress={start} />
  );
}
