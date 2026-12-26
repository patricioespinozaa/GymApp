import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { listExercises, muscleNames, type Exercise } from '@/features/exercises';
import { shortDate } from '@/shared/lib/dates';
import { formatNumber } from '@/shared/lib/format';
import { formatWeight, inUnit } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { LineChart } from '@/shared/ui/line-chart';
import { ListRow } from '@/shared/ui/list-row';
import { LitPanel } from '@/shared/ui/panel';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Stat } from '@/shared/ui/stat';

import { sessionsOf } from '../data/history-store';
import { progressOver, type Session } from '../domain/progress';
import { bestOf } from '../domain/workout';
import { doneText, effortText, text } from './text';
import { useNow } from './use-now';

interface SummaryProps {
  exercise: Exercise;
  /** At least one, newest first. */
  sessions: Session[];
  now: number;
}

function Summary({ exercise: { measure }, sessions, now }: SummaryProps) {
  const unit = useSetting('weightUnit');
  const best = bestOf(sessions.flatMap(({ sets }) => sets))!;
  const { shows, points: saved } = progressOver(sessions);
  const points =
    shows === 'weight'
      ? saved.map(({ time, value }) => ({ time, value: inUnit(value, unit) }))
      : saved;
  const title =
    shows === 'weight' ? text.weightProgressTitle(unit) : text.progressTitle[measure];
  const [first, last] = [points[0], points.at(-1)!].map(({ time, value }) => ({
    date: shortDate(time, now),
    value: formatNumber(value),
  }));
  return (
    <LitPanel style={styles.panel}>
      <View style={styles.stats}>
        {best.weightKg ? (
          <Stat value={formatWeight(best.weightKg, unit)} unit={unit} label={text.bestWeight} />
        ) : null}
        <Stat value={effortText(best, measure, unit)} label={text.bestSet} />
      </View>
      {points.length > 1 ? (
        <View style={styles.chart}>
          <AppText variant="caption" color="inkMuted">
            {title}
          </AppText>
          <LineChart
            points={points}
            start={first.date}
            end={last.date}
            accessibilityLabel={text.progressLabel(
              title,
              `${first.value} el ${first.date}`,
              `${last.value} el ${last.date}`,
            )}
          />
        </View>
      ) : (
        <AppText variant="caption" color="inkMuted">
          {text.oneSession}
        </AppText>
      )}
    </LitPanel>
  );
}

/** How an exercise goes: its best, a chart and every session. */
export function ProgressScreen({ exerciseId }: { exerciseId: number }) {
  const now = useNow(60_000);
  const unit = useSetting('weightUnit');
  const exercise = useStored(listExercises).find(({ id }) => id === exerciseId);
  const sessions = useStored((db) => sessionsOf(db, exerciseId));
  if (!exercise) {
    return (
      <Screen>
        <EmptyState title={text.goneExerciseTitle} action={text.back} onAction={router.back} />
      </Screen>
    );
  }
  const edit = () =>
    router.push({ pathname: '/exercise/[id]/edit', params: { id: exerciseId } });

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader
          title={exercise.name}
          caption={muscleNames[exercise.muscle]}
          onBack={router.back}
        >
          <Button label={text.edit} kind="quiet" icon="edit" onPress={edit} />
        </ScreenHeader>
        {sessions.length === 0 ? (
          <EmptyState title={text.noSessionsTitle} detail={text.noSessionsDetail} />
        ) : (
          <View style={styles.content}>
            <Summary exercise={exercise} sessions={sessions} now={now} />
            <View>
              <AppText variant="heading" accessibilityRole="header">
                {text.sessions}
              </AppText>
              {sessions.map(({ workoutId, startedAt, sets }) => (
                <ListRow
                  key={workoutId}
                  title={shortDate(startedAt, now)}
                  {...doneText(sets, exercise.measure, unit)}
                  onPress={() =>
                    router.push({ pathname: '/workout/[id]', params: { id: workoutId } })
                  }
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingBottom: space.l },
  content: { gap: space.xl, paddingHorizontal: space.l },
  panel: { gap: 20, padding: 20, paddingTop: space.xl },
  stats: { columnGap: space.xl, flexDirection: 'row', flexWrap: 'wrap', rowGap: space.s },
  chart: { gap: space.s },
});
