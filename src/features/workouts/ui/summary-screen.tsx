import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { longDate } from '@/shared/lib/dates';
import { formatMinutes, formatThousands } from '@/shared/lib/format';
import { inUnit } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { ListRow } from '@/shared/ui/list-row';
import { LitPanel } from '@/shared/ui/panel';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Stat } from '@/shared/ui/stat';
import { trySave } from '@/shared/ui/try-save';

import { bestBefore, deleteWorkout } from '../data/workout-store';
import {
  bestByExercise,
  countSets,
  isBetter,
  minutesBetween,
  volumeKg,
  type Workout,
} from '../domain/workout';
import { doneText, effortText, text } from './text';

interface Props {
  workout: Workout;
  finishedAt: number;
}

/** What was done in a finished workout. */
export function SummaryScreen({ workout, finishedAt }: Props) {
  const db = useDatabase();
  const unit = useSetting('weightUnit');
  const { id, name, startedAt, exercises } = workout;
  const remove = () =>
    Alert.alert(text.removeWorkoutTitle, text.removeWorkoutDetail, [
      { text: text.cancel, style: 'cancel' },
      {
        text: text.removeYes,
        style: 'destructive',
        onPress: () => {
          router.back();
          trySave(() => deleteWorkout(db, id));
        },
      },
    ]);
  const marks = useStored((from) =>
    bestByExercise(exercises).filter(({ exercise, best }) => {
      const before = bestBefore(from, exercise.id, startedAt);
      return before && isBetter(best, before);
    }),
  );

  return (
    <Screen footer={<Button label={text.close} onPress={router.back} />}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={name} caption={text.saved(longDate(startedAt))} />
        <View style={styles.stats}>
          <Stat
            value={formatMinutes(minutesBetween(startedAt, finishedAt))}
            label={text.duration}
          />
          <Stat value={String(countSets(exercises).done)} label={text.sets} />
          <Stat
            value={formatThousands(inUnit(volumeKg(exercises), unit))}
            unit={unit}
            label={text.volume}
          />
        </View>
        {marks.length > 0 && (
          <LitPanel style={styles.marks}>
            <View style={styles.marksTitle}>
              <Icon name="trophy" color="accentInk" />
              <AppText variant="caption" color="accentInk">
                {marks.length === 1 ? text.mark : text.marks}
              </AppText>
            </View>
            {marks.map(({ exercise, best }) => (
              <View key={exercise.id} style={styles.mark}>
                <AppText variant="heading" style={styles.name}>
                  {exercise.name}
                </AppText>
                <AppText variant="numeralL">{effortText(best, exercise.measure, unit)}</AppText>
              </View>
            ))}
          </LitPanel>
        )}
        <View style={styles.margin}>
          <AppText variant="heading" accessibilityRole="header" style={styles.heading}>
            {text.exercises}
          </AppText>
          {exercises.map((entry) => (
            <ListRow
              key={entry.id}
              title={entry.exercise.name}
              {...doneText(entry.sets, entry.exercise.measure, unit)}
            />
          ))}
        </View>
        <View style={styles.remove}>
          <Button label={text.removeWorkout} kind="danger" icon="trash" onPress={remove} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  remove: { paddingHorizontal: space.l, paddingTop: space.xl },
  scroll: { paddingBottom: space.xl },
  margin: { paddingHorizontal: space.l },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: space.l, padding: space.l },
  marks: { gap: space.s, marginHorizontal: space.l, padding: 20 },
  marksTitle: { alignItems: 'center', flexDirection: 'row', gap: space.s },
  mark: { alignItems: 'center', columnGap: space.m, flexDirection: 'row', flexWrap: 'wrap' },
  name: { flexBasis: 160, flexGrow: 1, flexShrink: 1 },
  heading: { paddingTop: space.xl },
});
