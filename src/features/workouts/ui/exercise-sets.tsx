import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { useSetting } from '@/shared/platform/settings';
import { useDatabase } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { CurrentSet } from '@/shared/ui/current-set';
import { Panel } from '@/shared/ui/panel';
import { SetRow } from '@/shared/ui/set-row';
import { attempt, trySave } from '@/shared/ui/try-save';

import { addSet, recordSet, removeFromWorkout, unmarkSet } from '../data/workout-store';
import { isDone, type WorkoutExercise, type WorkoutSet } from '../domain/workout';
import type { SetField } from './set-screen';
import { effortText, entryGoalText, setValues, text } from './text';

interface Props {
  workoutId: number;
  entry: WorkoutExercise;
  /** "Ejercicio 1 de 9" */
  position: string;
  /** Called when the last set to do is marked. */
  onComplete: () => void;
}

/** The exercise that is open in a workout, with its sets. */
export function ExerciseSets({ workoutId, entry, position, onComplete }: Props) {
  const db = useDatabase();
  const unit = useSetting('weightUnit');
  const [failed, setFailed] = useState<number | null>(null);
  const { exercise, sets } = entry;
  const current = sets.find((set) => !isDone(set));

  const toggle = (set: WorkoutSet) => {
    if (isDone(set)) {
      setFailed(null);
      trySave(() => unmarkSet(db, set.id));
      return;
    }
    const saved = attempt(() => recordSet(db, set.id, set));
    setFailed(saved ? null : set.id);
    if (saved && set === current && sets.filter((one) => !isDone(one)).length === 1) onComplete();
  };
  const remove = () =>
    Alert.alert(text.removeEntryTitle(exercise.name), text.removeEntryDetail, [
      { text: text.cancel, style: 'cancel' },
      {
        text: text.remove,
        style: 'destructive',
        onPress: () => trySave(() => removeFromWorkout(db, entry.id)),
      },
    ]);

  const edit = (set: WorkoutSet, field: SetField) =>
    router.push({
      pathname: '/workout/[id]/set/[set]',
      params: { id: workoutId, set: set.id, field },
    });
  const last = (set: WorkoutSet) =>
    set.previous ? effortText(set.previous, exercise.measure, unit) : undefined;
  const rows = (some: WorkoutSet[]) =>
    some.length > 0 && (
      <Panel>
        {some.map((set) => (
          <SetRow
            key={set.id}
            number={sets.indexOf(set) + 1}
            effort={effortText(set, exercise.measure, unit)}
            previous={last(set)}
            state={isDone(set) ? 'done' : set.id === failed ? 'failed' : 'pending'}
            onEdit={() => edit(set, set.weightKg === null ? 'amount' : 'weight')}
            onToggle={() => toggle(set)}
          />
        ))}
      </Panel>
    );
  const place = current ? sets.indexOf(current) : sets.length;

  return (
    <View style={styles.block}>
      <View style={styles.title}>
        <AppText variant="caption" color="inkMuted">
          {position}
        </AppText>
        <AppText variant="title" accessibilityRole="header">
          {exercise.name}
        </AppText>
        <AppText variant="caption" color="inkMuted">
          {entryGoalText(entry)}
        </AppText>
      </View>
      {rows(sets.slice(0, place))}
      {current && (
        <CurrentSet
          number={place + 1}
          total={sets.length}
          previous={last(current)}
          values={setValues(current, exercise.measure, unit)}
          failed={current.id === failed}
          onEdit={(value) => edit(current, value === 0 ? 'weight' : 'amount')}
          onMark={() => toggle(current)}
        />
      )}
      {rows(sets.slice(place + 1))}
      <View style={styles.actions}>
        <Button
          label={text.addSet}
          kind="secondary"
          icon="plus"
          onPress={() => trySave(() => addSet(db, entry.id))}
        />
        <Button label={text.removeEntry} kind="quiet" onPress={remove} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: space.m, paddingBottom: space.l, paddingHorizontal: space.l },
  title: { paddingTop: space.l },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
});
