import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { pressKey, REPS, WEIGHT, type NumberKey } from '@/shared/lib/number-entry';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { FieldError } from '@/shared/ui/field-error';
import { NumberPad, ValueField } from '@/shared/ui/number-pad';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { trySave } from '@/shared/ui/try-save';

import { getRoutine, saveGoal } from '../data/routine-store';
import { readEntry, toEntry, type GoalField, type GoalProblem } from '../domain/goal-entry';
import type { RoutineExercise } from '../domain/routine';
import { GoneState } from './gone-state';
import { text } from './text';

function GoalForm({ entry: { id, exercise, goal } }: { entry: RoutineExercise }) {
  const db = useDatabase();
  const [values, setValues] = useState(() => toEntry(goal));
  const [active, setActive] = useState<GoalField>('sets');
  /** The first key after opening a field replaces its value. */
  const [untouched, setUntouched] = useState(true);
  const [problem, setProblem] = useState<GoalProblem>();

  const open = (field: GoalField) => {
    setActive(field);
    setUntouched(true);
  };
  const press = (key: NumberKey) => {
    const now = untouched ? '' : values[active];
    const next = pressKey(now, key, active === 'weightKg' ? WEIGHT : REPS);
    setValues({ ...values, [active]: next });
    setUntouched(false);
    setProblem(undefined);
  };
  const save = () => {
    const read = readEntry(values);
    if ('problem' in read) {
      setProblem(read.problem);
      return;
    }
    if (trySave(() => saveGoal(db, id, read.goal))) router.back();
  };

  const field = (name: GoalField, label: string, unit?: string) => (
    <ValueField
      small
      label={label}
      value={values[name]}
      unit={unit}
      active={active === name}
      onPress={() => open(name)}
    />
  );

  return (
    <Screen
      footer={
        <>
          {problem && <FieldError message={text.problems[problem]} />}
          <NumberPad decimals={active === 'weightKg'} onKey={press} />
          <Button label={text.save} onPress={save} />
        </>
      }
    >
      <ScrollView>
        <ScreenHeader title={exercise.name} onBack={router.back} compact />
        <View style={styles.form}>
          <View style={styles.row}>
            {field('sets', text.sets)}
            {field('weightKg', text.weight, 'kg')}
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
