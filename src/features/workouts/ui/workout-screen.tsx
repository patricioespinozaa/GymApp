import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { trySave } from '@/shared/ui/try-save';

import { deleteWorkout, finishWorkout, getWorkout } from '../data/workout-store';
import { countSets, currentExercise, minutesBetween, type Workout } from '../domain/workout';
import { ExerciseSets } from './exercise-sets';
import { RestBar } from './rest-bar';
import { SummaryScreen } from './summary-screen';
import { text } from './text';
import { useNow } from './use-now';

function WorkoutInProgress({ workout }: { workout: Workout }) {
  const db = useDatabase();
  const now = useNow(10_000);
  /** Exercise that the user opened. Without it, the one to do now. */
  const [opened, setOpened] = useState<number | null>(null);
  const { id, name, startedAt, rest, exercises } = workout;
  const { done, total } = countSets(exercises);
  const open =
    exercises.find((entry) => entry.id === opened) ?? currentExercise(exercises) ?? exercises.at(-1);

  const add = () => router.push({ pathname: '/workout/[id]/add', params: { id } });
  const discard = () => {
    router.dismissTo('/');
    trySave(() => deleteWorkout(db, id));
  };
  const confirmDiscard = (title: string, detail: string) =>
    Alert.alert(title, detail, [
      { text: text.cancel, style: 'cancel' },
      { text: text.discardYes, style: 'destructive', onPress: discard },
    ]);
  const finish = () => {
    if (done === 0) return confirmDiscard(text.nothingTitle, text.nothingDetail);
    const save = () => trySave(() => finishWorkout(db, id));
    if (done === total) return void save();
    Alert.alert(text.leftTitle(total - done), text.leftDetail, [
      { text: text.cancel, style: 'cancel' },
      { text: text.finish, onPress: save },
    ]);
  };

  return (
    <Screen>
      <ScreenHeader title={name} onBack={router.back} compact>
        <Button label={text.finish} kind="quiet" onPress={finish} />
      </ScreenHeader>
      <AppText variant="caption" color="inkMuted" style={styles.margin}>
        {text.progress(minutesBetween(startedAt, Math.max(now, startedAt)), done, total)}
      </AppText>
      <ScrollView contentContainerStyle={styles.scroll}>
        {exercises.length === 0 && (
          <EmptyState title={text.emptyTitle} detail={text.emptyDetail} />
        )}
        {exercises.map((entry) => {
          if (entry === open) {
            return (
              <ExerciseSets
                key={entry.id}
                workoutId={id}
                entry={entry}
                onComplete={() => setOpened(null)}
              />
            );
          }
          const sets = countSets([entry]);
          return (
            <View key={entry.id} style={styles.margin}>
              <ListRow
                title={entry.exercise.name}
                detail={text.entryProgress(sets.done, sets.total)}
                onPress={() => setOpened(entry.id)}
              />
            </View>
          );
        })}
        <View style={styles.actions}>
          <Button
            label={text.addExercises}
            kind={exercises.length === 0 ? 'primary' : 'secondary'}
            onPress={add}
          />
          <Button
            label={text.discard}
            kind="danger"
            onPress={() => confirmDiscard(text.discardTitle, text.discardDetail)}
          />
        </View>
      </ScrollView>
      {rest && <RestBar workoutId={id} rest={rest} />}
    </Screen>
  );
}

/** A workout: its sets while it is in progress, and its summary afterwards. */
export function WorkoutScreen({ id }: { id: number }) {
  const workout = useStored((db) => getWorkout(db, id));
  if (!workout) {
    return (
      <Screen>
        <EmptyState title={text.goneTitle} action={text.back} onAction={router.back} />
      </Screen>
    );
  }
  return workout.finishedAt === null ? (
    <WorkoutInProgress workout={workout} />
  ) : (
    <SummaryScreen workout={workout} finishedAt={workout.finishedAt} />
  );
}

const styles = StyleSheet.create({
  margin: { paddingHorizontal: space.l },
  scroll: { flexGrow: 1, paddingBottom: space.l },
  actions: { gap: space.s, paddingHorizontal: space.l, paddingTop: space.xl },
});
