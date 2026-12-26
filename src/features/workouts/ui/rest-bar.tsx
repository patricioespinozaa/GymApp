import { useEffect } from 'react';
import { Vibration } from 'react-native';

import { useDatabase } from '@/shared/platform/stored';
import { RestTimer } from '@/shared/ui/rest-timer';
import { trySave } from '@/shared/ui/try-save';

import { adjustRest, stopRest } from '../data/workout-store';
import type { Workout } from '../domain/workout';
import { useNow } from './use-now';

/** After this many milliseconds the rest ended while the app was away, and nobody waits for it. */
const LATE = 2000;

interface Props {
  workoutId: number;
  rest: NonNullable<Workout['rest']>;
}

/** Counts the rest and vibrates at its end. */
export function RestBar({ workoutId, rest: { endsAt, seconds } }: Props) {
  const db = useDatabase();
  const now = useNow(250);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        if (Date.now() - endsAt < LATE) Vibration.vibrate(600);
        trySave(() => stopRest(db, workoutId));
      },
      Math.max(endsAt - Date.now(), 0),
    );
    return () => clearTimeout(timer);
  }, [db, workoutId, endsAt]);

  return (
    <RestTimer
      // The last tick can be older than a rest that has just started.
      left={Math.min((endsAt - now) / 1000, seconds)}
      total={seconds}
      onAdjust={(change) => trySave(() => adjustRest(db, workoutId, change))}
      onSkip={() => trySave(() => stopRest(db, workoutId))}
    />
  );
}
