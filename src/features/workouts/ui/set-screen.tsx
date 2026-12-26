import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { PlatesOfSet } from '@/features/plates';
import { parseEntry, REPS, WEIGHT } from '@/shared/lib/number-entry';
import { formatWeight, readWeight } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button, IconButton } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { FieldError } from '@/shared/ui/field-error';
import { NumberPad, ValueField } from '@/shared/ui/number-pad';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { trySave } from '@/shared/ui/try-save';
import { useNumberEntry } from '@/shared/ui/use-number-entry';

import { getWorkout, recordSet, removeSet } from '../data/workout-store';
import { isDone, type WorkoutExercise, type WorkoutSet } from '../domain/workout';
import { effortText, text } from './text';

export type SetField = 'weight' | 'amount';

interface FormProps {
  entry: WorkoutExercise;
  set: WorkoutSet;
  field: SetField;
}

function SetForm({ entry: { exercise, sets }, set, field }: FormProps) {
  const db = useDatabase();
  const unit = useSetting('weightUnit');
  const { values, active, open, press } = useNumberEntry<SetField>(
    {
      weight: set.weightKg === null ? '' : formatWeight(set.weightKg, unit),
      amount: String(set.amount),
    },
    field,
    { weight: WEIGHT, amount: REPS },
  );
  const [checked, setChecked] = useState(false);
  const amount = parseEntry(values.amount);
  const weightKg = readWeight(values.weight, unit, set.weightKg);
  const { measure } = exercise;

  const save = () => {
    setChecked(true);
    if (!amount) return;
    if (trySave(() => recordSet(db, set.id, { weightKg, amount }))) router.back();
  };
  const remove = () => {
    router.back();
    trySave(() => removeSet(db, set.id));
  };
  const askToRemove = () => {
    if (!isDone(set)) return remove();
    Alert.alert(text.removeSetTitle, text.removeSetDetail, [
      { text: text.cancel, style: 'cancel' },
      { text: text.remove, style: 'destructive', onPress: remove },
    ]);
  };

  return (
    <Screen
      footer={
        <>
          {checked && !amount && <FieldError message={text.noAmount[measure]} />}
          <NumberPad decimals={active === 'weight'} onKey={press} />
          <Button label={text.saveSet} onPress={save} />
        </>
      }
    >
      <ScrollView>
        <ScreenHeader
          title={text.setTitle(sets.indexOf(set) + 1, sets.length)}
          caption={exercise.name}
          onBack={router.back}
          compact
        >
          <IconButton icon="trash" accessibilityLabel={text.removeSet} onPress={askToRemove} />
        </ScreenHeader>
        <View style={styles.form}>
          <View style={styles.row}>
            <ValueField
              label={text.weight}
              value={values.weight}
              unit={unit}
              active={active === 'weight'}
              onPress={() => open('weight')}
            />
            <ValueField
              label={text.amount[measure]}
              value={values.amount}
              active={active === 'amount'}
              onPress={() => open('amount')}
            />
          </View>
          <PlatesOfSet weightKg={weightKg} load={exercise.load} />
          {set.previous && (
            <AppText variant="caption" color="inkMuted">
              {text.lastTime(effortText(set.previous, measure, unit))}
            </AppText>
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}

interface Props {
  workoutId: number;
  setId: number;
  /** Value to type first. */
  field?: SetField;
}

/** Weight and repetitions or seconds of a set. Saving marks it. */
export function SetScreen({ workoutId, setId, field = 'weight' }: Props) {
  const workout = useStored((db) => getWorkout(db, workoutId));
  for (const entry of workout?.finishedAt === null ? workout.exercises : []) {
    const set = entry.sets.find((one) => one.id === setId);
    if (set) return <SetForm entry={entry} set={set} field={field} />;
  }
  return (
    <Screen>
      <EmptyState title={text.goneSetTitle} action={text.back} onAction={router.back} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: space.m, paddingTop: space.l, paddingHorizontal: space.l },
  row: { flexDirection: 'row', gap: space.s },
});
