import { router } from 'expo-router';

import { ExercisePicker } from '@/features/exercises';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { trySave } from '@/shared/ui/try-save';

import { addExercises, getRoutine } from '../data/routine-store';
import { GoneState } from './gone-state';
import { text } from './text';

export function AddExercisesScreen({ id }: { id: number }) {
  const db = useDatabase();
  const routine = useStored((from) => getRoutine(from, id));
  if (!routine) return <GoneState title={text.goneTitle} />;
  return (
    <ExercisePicker
      onAdd={(chosen) => {
        if (trySave(() => addExercises(db, id, chosen))) router.back();
      }}
    />
  );
}
