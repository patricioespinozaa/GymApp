import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { formatNumber } from '@/shared/lib/format';
import { useDatabase } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { SetHeader, SetRow } from '@/shared/ui/set-row';
import { attempt, trySave } from '@/shared/ui/try-save';

import { addSet, recordSet, removeFromWorkout, unmarkSet } from '../data/workout-store';
import { isDone, type WorkoutExercise, type WorkoutSet } from '../domain/workout';
import { effortText, entryGoalText, text, valueLabels } from './text';

interface Props {
  workoutId: number;
  entry: WorkoutExercise;
  /** Called when the last set to do is marked. */
  onComplete: () => void;
}

/** The exercise that is open in a workout, with its sets. */
export function ExerciseSets({ workoutId, entry, onComplete }: Props) {
  const db = useDatabase();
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
  const stateOf = (set: WorkoutSet) => {
    if (isDone(set)) return 'done';
    if (set.id === failed) return 'failed';
    return set === current ? 'current' : 'pending';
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

  return (
    <View style={styles.block}>
      <View style={styles.margin}>
        <AppText variant="heading" accessibilityRole="header">
          {exercise.name}
        </AppText>
        <AppText variant="caption" color="inkMuted">
          {entryGoalText(entry)}
        </AppText>
      </View>
      <SetHeader columns={text.columns[exercise.measure]} />
      {sets.map((set, index) => {
        const [weight, amount] = valueLabels(set, exercise.measure);
        return (
          <SetRow
            key={set.id}
            number={index + 1}
            previous={set.previous ? effortText(set.previous, exercise.measure) : '–'}
            values={[
              { label: weight, text: set.weightKg === null ? '–' : formatNumber(set.weightKg) },
              { label: amount, text: String(set.amount) },
            ]}
            state={stateOf(set)}
            onEdit={(value) =>
              router.push({
                pathname: '/workout/[id]/set/[set]',
                params: { id: workoutId, set: set.id, field: value === 0 ? 'weight' : 'amount' },
              })
            }
            onToggle={() => toggle(set)}
          />
        );
      })}
      <View style={[styles.margin, styles.actions]}>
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
  block: { gap: space.xs, paddingVertical: space.m },
  margin: { paddingHorizontal: space.l },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s, paddingTop: space.s },
});
