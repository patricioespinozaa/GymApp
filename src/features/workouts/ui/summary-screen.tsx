import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { longDate } from '@/shared/lib/dates';
import { formatMinutes, formatThousands } from '@/shared/lib/format';
import { useStored } from '@/shared/platform/stored';
import { radius, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';
import { AppText } from '@/shared/ui/app-text';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Stat } from '@/shared/ui/stat';

import { bestBefore } from '../data/workout-store';
import { bestOf, countSets, isBetter, minutesBetween, volumeKg, type Workout } from '../domain/workout';
import { doneText, effortText, text } from './text';

interface Props {
  workout: Workout;
  finishedAt: number;
}

/** What was done in a finished workout. */
export function SummaryScreen({ workout, finishedAt }: Props) {
  const { colors } = useTheme();
  const { name, startedAt, exercises } = workout;
  const marks = useStored((db) =>
    exercises.flatMap(({ id, exercise, sets }) => {
      const best = bestOf(sets);
      const before = bestBefore(db, exercise.id, startedAt);
      return best && before && isBetter(best, before) ? [{ id, exercise, best }] : [];
    }),
  );

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={name} onBack={router.back} />
        <AppText variant="caption" color="inkMuted" style={styles.margin}>
          {text.saved(longDate(startedAt))}
        </AppText>
        <View style={styles.stats}>
          <Stat
            value={formatMinutes(minutesBetween(startedAt, finishedAt))}
            label={text.duration}
          />
          <Stat value={String(countSets(exercises).done)} label={text.sets} />
          <Stat value={formatThousands(volumeKg(exercises))} unit="kg" label={text.volume} />
        </View>
        {marks.map(({ id, exercise, best }) => (
          <View key={id} style={[styles.mark, { backgroundColor: colors.accentSoft }]}>
            <AppText variant="caption" color="accentInk">
              {text.mark}
            </AppText>
            <AppText variant="heading">{exercise.name}</AppText>
            <AppText variant="numeralM">{effortText(best, exercise.measure)}</AppText>
          </View>
        ))}
        <View style={styles.margin}>
          <AppText variant="heading" accessibilityRole="header" style={styles.heading}>
            {text.exercises}
          </AppText>
          {exercises.map((entry) => (
            <ListRow key={entry.id} title={entry.exercise.name} {...doneText(entry)} />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  margin: { paddingHorizontal: space.l },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: space.l, padding: space.l },
  mark: { borderRadius: radius.m, gap: 2, marginBottom: space.s, marginHorizontal: space.l, padding: space.l },
  heading: { paddingTop: space.m },
});
