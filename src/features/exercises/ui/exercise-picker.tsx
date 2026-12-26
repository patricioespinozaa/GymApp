import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/shared/ui/button';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { SelectRow } from '@/shared/ui/select-row';

import type { Exercise } from '../domain/exercise';
import { ExerciseBrowser } from './exercise-browser';
import { text } from './text';

/** The library, to choose several exercises. They are given in the order of the presses. */
export function ExercisePicker({ onAdd }: { onAdd: (exercises: Exercise[]) => void }) {
  const [chosen, setChosen] = useState<Exercise[]>([]);
  const isChosen = (exercise: Exercise) => chosen.some((one) => one.id === exercise.id);
  const toggle = (exercise: Exercise) =>
    setChosen((now) =>
      now.some((one) => one.id === exercise.id)
        ? now.filter((one) => one.id !== exercise.id)
        : [...now, exercise],
    );

  return (
    <Screen
      footer={
        chosen.length > 0 && (
          <Button label={text.addChosen(chosen.length)} onPress={() => onAdd(chosen)} />
        )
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
