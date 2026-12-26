import { router } from 'expo-router';
import { useState } from 'react';

import { ExerciseBrowser, type Exercise } from '@/features/exercises';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { Button } from '@/shared/ui/button';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { SelectRow } from '@/shared/ui/select-row';
import { trySave } from '@/shared/ui/try-save';

import { addExercises, getRoutine } from '../data/routine-store';
import { GoneState } from './gone-state';
import { text } from './text';

/** The library, to choose several exercises. They are added in the order of the presses. */
export function AddExercisesScreen({ id }: { id: number }) {
  const db = useDatabase();
  const routine = useStored((from) => getRoutine(from, id));
  const [chosen, setChosen] = useState<Exercise[]>([]);
  const isChosen = (exercise: Exercise) => chosen.some((one) => one.id === exercise.id);
  const toggle = (exercise: Exercise) =>
    setChosen((now) =>
      now.some((one) => one.id === exercise.id)
        ? now.filter((one) => one.id !== exercise.id)
        : [...now, exercise],
    );

  const add = () => {
    if (trySave(() => addExercises(db, id, chosen))) router.back();
  };

  if (!routine) return <GoneState title={text.goneTitle} />;

  return (
    <Screen
      footer={
        chosen.length > 0 && <Button label={text.addChosen(chosen.length)} onPress={add} />
      }
    >
      <ScreenHeader title={text.choose} onBack={router.back} />
      <ExerciseBrowser
        onCreate={(name) => router.push({ pathname: '/exercise/new', params: { name } })}
        renderRow={(exercise, detail) => (
          <SelectRow
            title={exercise.name}
            detail={detail}
            selected={isChosen(exercise)}
            onToggle={() => toggle(exercise)}
          />
        )}
      />
    </Screen>
  );
}
