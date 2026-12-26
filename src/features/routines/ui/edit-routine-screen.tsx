import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';
import { AppText } from '@/shared/ui/app-text';
import { Button, IconButton } from '@/shared/ui/button';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { TextField } from '@/shared/ui/text-field';
import { trySave } from '@/shared/ui/try-save';

import {
  copyRoutine,
  deleteRoutine,
  getRoutine,
  moveExercise,
  removeExercise,
  renameRoutine,
} from '../data/routine-store';
import type { RoutineExercise } from '../domain/routine';
import { GoneState } from './gone-state';
import { text } from './text';

/** Name, order and end of a routine. The order is saved at once; the name, with its button. */
export function EditRoutineScreen({ id }: { id: number }) {
  const db = useDatabase();
  const { colors } = useTheme();
  const routine = useStored((from) => getRoutine(from, id));
  const [name, setName] = useState(routine?.name ?? '');
  if (!routine) return <GoneState title={text.goneTitle} />;

  const { exercises } = routine;
  const empty = name.trim() === '';

  const drop = ({ id: entry, exercise }: RoutineExercise) =>
    Alert.alert(text.dropTitle(exercise.name), text.dropDetail, [
      { text: text.cancel, style: 'cancel' },
      {
        text: text.dropYes,
        style: 'destructive',
        onPress: () => trySave(() => removeExercise(db, entry)),
      },
    ]);

  const copy = () =>
    trySave(() => {
      const copied = copyRoutine(db, id, text.copyName(routine.name));
      router.dismissTo('/routines');
      router.push({ pathname: '/routine/[id]', params: { id: copied } });
    });

  const remove = () =>
    Alert.alert(text.removeTitle(routine.name), text.removeDetail, [
      { text: text.cancel, style: 'cancel' },
      {
        text: text.removeYes,
        style: 'destructive',
        onPress: () => {
          router.dismissTo('/routines');
          trySave(() => deleteRoutine(db, id));
        },
      },
    ]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ScreenHeader title={text.editTitle} onBack={router.back} />
        <View style={styles.name}>
          <TextField
            label={text.name}
            value={name}
            onChange={setName}
            error={empty ? text.noName : undefined}
          />
          {!empty && name.trim() !== routine.name && (
            <Button
              label={text.saveName}
              onPress={() => trySave(() => renameRoutine(db, id, name))}
            />
          )}
        </View>
        {exercises.map((entry, index) => {
          const { id: entryId, exercise } = entry;
          return (
            <View key={entryId} style={[styles.row, { borderBottomColor: colors.line }]}>
              <AppText variant="heading" style={styles.words}>
                {exercise.name}
              </AppText>
              <IconButton
                icon="up"
                accessibilityLabel={text.up(exercise.name)}
                disabled={index === 0}
                onPress={() => trySave(() => moveExercise(db, entryId, 'up'))}
              />
              <IconButton
                icon="down"
                accessibilityLabel={text.down(exercise.name)}
                disabled={index === exercises.length - 1}
                onPress={() => trySave(() => moveExercise(db, entryId, 'down'))}
              />
              <IconButton
                icon="trash"
                accessibilityLabel={text.drop(exercise.name)}
                onPress={() => drop(entry)}
              />
            </View>
          );
        })}
        <View style={styles.actions}>
          <Button label={text.copy} kind="secondary" onPress={copy} />
          <Button label={text.remove} kind="danger" icon="trash" onPress={remove} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xxl },
  name: { gap: space.m, paddingBottom: space.m, paddingHorizontal: space.l },
  row: {
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    marginLeft: space.l,
    marginRight: space.s,
    minHeight: 60,
  },
  words: { flex: 1, paddingVertical: space.s },
  actions: { gap: space.s, paddingHorizontal: space.l, paddingTop: space.xl },
});
