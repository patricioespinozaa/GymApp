import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { Chip } from '@/shared/ui/chip';
import { EmptyState } from '@/shared/ui/empty-state';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { TextField } from '@/shared/ui/text-field';

import { deleteExercise, listExercises, routinesWith, saveExercise } from '../data/exercise-store';
import { checkName, MUSCLES, type ExerciseDraft, type Measure } from '../domain/exercise';
import { measureNames, muscleNames, text } from './text';

function Choice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.choice}>
      <AppText variant="label">{title}</AppText>
      <View style={styles.options}>{children}</View>
    </View>
  );
}

interface Props {
  /** Exercise to change. Without it, a new one. */
  id?: number;
  /** Name to start a new one with. */
  name?: string;
}

/** Form of an exercise. Nothing is saved until the button is pressed. */
export function ExerciseFormScreen({ id, name = '' }: Props) {
  const db = useDatabase();
  const library = useStored(listExercises);
  const saved = library.find((exercise) => exercise.id === id);
  const [draft, setDraft] = useState<ExerciseDraft>(
    saved ?? { name, muscle: 'chest', measure: 'reps', perSide: false },
  );
  const [checked, setChecked] = useState(false);
  const problem = checkName(
    draft.name,
    library.filter((exercise) => exercise.id !== id),
  );
  const change = (part: Partial<ExerciseDraft>) => setDraft((now) => ({ ...now, ...part }));

  if (id !== undefined && !saved) {
    return (
      <Screen>
        <EmptyState title={text.goneTitle} action={text.back} onAction={router.back} />
      </Screen>
    );
  }

  const save = () => {
    setChecked(true);
    if (problem) return;
    // Left first: this view would find its own name taken for a moment.
    router.back();
    saveExercise(db, draft, id);
  };

  const remove = (exerciseId: number) => {
    const routines = routinesWith(db, exerciseId);
    if (routines.length > 0) {
      Alert.alert(text.inUseTitle, text.inUseDetail(routines), [{ text: text.ok }]);
      return;
    }
    Alert.alert(text.removeTitle(draft.name), text.removeDetail, [
      { text: text.cancel, style: 'cancel' },
      {
        text: text.removeYes,
        style: 'destructive',
        onPress: () => {
          router.back();
          deleteExercise(db, exerciseId);
        },
      },
    ]);
  };

  return (
    <Screen footer={<Button label={text.save} onPress={save} />}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <ScreenHeader title={saved ? text.editTitle : text.newTitle} onBack={router.back} />
        <View style={styles.form}>
          <TextField
            label={text.name}
            value={draft.name}
            onChange={(value) => change({ name: value })}
            error={checked && problem ? text.problems[problem] : undefined}
            autoFocus={!saved && !name}
          />
          <Choice title={text.muscle}>
            {MUSCLES.map((muscle) => (
              <Chip
                key={muscle}
                label={muscleNames[muscle]}
                selected={draft.muscle === muscle}
                onPress={() => change({ muscle })}
              />
            ))}
          </Choice>
          <Choice title={text.measure}>
            {(Object.keys(measureNames) as Measure[]).map((measure) => (
              <Chip
                key={measure}
                label={measureNames[measure]}
                selected={draft.measure === measure}
                onPress={() => change({ measure })}
              />
            ))}
          </Choice>
          <Choice title={text.sides}>
            {[false, true].map((perSide) => (
              <Chip
                key={String(perSide)}
                label={perSide ? text.perSide : text.bothSides}
                selected={draft.perSide === perSide}
                onPress={() => change({ perSide })}
              />
            ))}
          </Choice>
          {saved && (
            <Button
              label={text.remove}
              kind="danger"
              icon="trash"
              onPress={() => remove(saved.id)}
            />
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: space.xl, paddingBottom: space.xl, paddingHorizontal: space.l },
  choice: { gap: space.m },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
});
