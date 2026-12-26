import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { REPS, WEIGHT, type NumberFormat } from '@/shared/lib/number-entry';
import { useSetting } from '@/shared/platform/settings';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { FieldError } from '@/shared/ui/field-error';
import { NumberPad, ValueField } from '@/shared/ui/number-pad';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { trySave } from '@/shared/ui/try-save';
import { useNumberEntry } from '@/shared/ui/use-number-entry';

import { getRoutine, saveGoal } from '../data/routine-store';
import { readEntry, toEntry, type GoalField, type GoalProblem } from '../domain/goal-entry';
import type { RoutineExercise } from '../domain/routine';
import { GoneState } from './gone-state';
import { text } from './text';

const formats: Record<GoalField, NumberFormat> = {
  sets: REPS,
  weight: WEIGHT,
  min: REPS,
  max: REPS,
  restSeconds: REPS,
};

function GoalForm({ entry: { id, exercise, goal } }: { entry: RoutineExercise }) {
  const db = useDatabase();
  const unit = useSetting('weightUnit');
  const { values, active, open, press } = useNumberEntry<GoalField>(
    toEntry(goal, unit),
    'sets',
    formats,
  );
  const [problem, setProblem] = useState<GoalProblem>();

  const save = () => {
    const read = readEntry(values, unit, goal.weightKg);
    if ('problem' in read) {
      setProblem(read.problem);
      return;
    }
    if (trySave(() => saveGoal(db, id, read.goal))) router.back();
  };

  const field = (name: GoalField, label: string, suffix?: string) => (
    <ValueField
      small
      label={label}
      value={values[name]}
      unit={suffix}
      active={active === name}
      onPress={() => open(name)}
    />
  );

  return (
    <Screen
      footer={
        <>
          {problem && <FieldError message={text.problems[problem]} />}
          <NumberPad decimals={active === 'weight'} onKey={(key) => {
              press(key);
              setProblem(undefined);
            }} />
          <Button label={text.save} onPress={save} />
        </>
      }
    >
      <ScrollView>
        <ScreenHeader title={exercise.name} onBack={router.back} compact />
        <View style={styles.form}>
          <View style={styles.row}>
            {field('sets', text.sets)}
            {field('weight', text.weight, unit)}
          </View>
          <View style={styles.row}>
            {field('min', text.min[exercise.measure])}
            {field('max', text.max[exercise.measure])}
            {field('restSeconds', text.rest, 's')}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

/** Sets, range, weight and rest of an exercise of a routine. */
export function GoalScreen({ routineId, entryId }: { routineId: number; entryId: number }) {
  const routine = useStored((db) => getRoutine(db, routineId));
  const entry = routine?.exercises.find((one) => one.id === entryId);
  return entry ? <GoalForm entry={entry} /> : <GoneState title={text.goneExerciseTitle} />;
}

const styles = StyleSheet.create({
  form: { gap: space.s, paddingHorizontal: space.l, paddingTop: space.s },
  row: { flexDirection: 'row', gap: space.s },
});
