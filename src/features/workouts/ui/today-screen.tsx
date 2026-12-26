import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { getRoutine, RoutineFacts } from '@/features/routines';
import { dayIndex, longDate, recentDate, weekStart } from '@/shared/lib/dates';
import type { Database } from '@/shared/platform/database';
import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button, IconButton } from '@/shared/ui/button';
import { ListRow } from '@/shared/ui/list-row';
import { LitPanel } from '@/shared/ui/panel';
import { ProgressStrip } from '@/shared/ui/progress-strip';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { recentWorkouts } from '../data/history-store';
import {
  activeWorkoutId,
  getWorkout,
  startsSince,
} from '../data/workout-store';
import { trainedDays } from '../domain/today';
import { countSets, minutesBetween, progressOf } from '../domain/workout';
import { StartButton } from './start-button';
import { text, workoutFacts } from './text';
import { readDueRoutineId } from './use-due-routine';
import { useNow } from './use-now';
import { WeekDays } from './week-days';

function readActive(db: Database) {
  const id = activeWorkoutId(db);
  return id === null ? null : getWorkout(db, id);
}

function readNext(db: Database) {
  const id = readDueRoutineId(db);
  return id === null ? null : getRoutine(db, id);
}

function Section({ title, aside, children }: { title: string; aside?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionTitle}>
        <AppText variant="heading" accessibilityRole="header">
          {title}
        </AppText>
        {aside && (
          <AppText variant="caption" color="inkMuted">
            {aside}
          </AppText>
        )}
      </View>
      {children}
    </View>
  );
}

/** What to do now, on top of what was done lately. */
function NextStep({ now }: { now: number }) {
  const active = useStored(readActive);
  const next = useStored(readNext);
  if (active) {
    const { done, total } = countSets(active.exercises);
    const minutes = minutesBetween(active.startedAt, Math.max(now, active.startedAt));
    return (
      <LitPanel style={styles.panel}>
        <View>
          <AppText variant="caption" color="accentInk">
            {text.active}
          </AppText>
          <AppText variant="title">{active.name}</AppText>
          <AppText color="inkMuted">{text.progress(minutes, done, total)}</AppText>
        </View>
        <ProgressStrip parts={progressOf(active.exercises)} />
        <StartButton routineId={null} />
      </LitPanel>
    );
  }
  if (!next) {
    return (
      <>
        <AppText variant="title">{text.noneTitle}</AppText>
        <AppText color="inkMuted">{text.noneDetail}</AppText>
        <Button label={text.createRoutine} onPress={() => router.push('/routine/new')} />
        <StartButton routineId={null} />
      </>
    );
  }
  return (
    <>
      <LitPanel style={styles.panel}>
        <View>
          <AppText variant="caption" color="accentInk">
            {text.next}
          </AppText>
          <AppText variant="title">{next.name}</AppText>
        </View>
        <RoutineFacts exercises={next.exercises} />
        <StartButton routineId={next.id} />
      </LitPanel>
      <StartButton routineId={null} />
    </>
  );
}

export function TodayScreen() {
  const now = useNow(10_000);
  const monday = weekStart(now);
  const starts = useStored((db) => startsSince(db, monday));
  const recent = useStored((db) => recentWorkouts(db, 3));

  return (
    <Screen inTabs>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={text.today} caption={longDate(now)}>
          <IconButton
            icon="settings"
            accessibilityLabel={text.settings}
            onPress={() => router.push('/settings')}
          />
        </ScreenHeader>
        <View style={styles.next}>
          <NextStep now={now} />
        </View>
        <Section title={text.week} aside={text.weekCount(starts.length)}>
          <WeekDays trained={trainedDays(starts, now)} today={dayIndex(now)} />
        </Section>
        {recent.length > 0 && (
          <Section title={text.recent}>
            <View>
              {recent.map(({ id, name, startedAt, finishedAt, setCount }) => (
                <ListRow
                  key={id}
                  title={name}
                  detail={workoutFacts(recentDate(startedAt, now), setCount, startedAt, finishedAt)}
                  onPress={() => router.push({ pathname: '/workout/[id]', params: { id } })}
                />
              ))}
            </View>
          </Section>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  next: { gap: space.s, paddingBottom: space.l, paddingHorizontal: space.l },
  panel: { gap: 20, padding: 20, paddingTop: space.xl },
  section: { gap: space.m, paddingHorizontal: space.l, paddingTop: space.l },
  sectionTitle: {
    alignItems: 'baseline',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.s,
    justifyContent: 'space-between',
  },
});
