import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { dayName, monthName, monthStart } from '@/shared/lib/dates';
import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { IconButton } from '@/shared/ui/button';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { firstStart, workoutsBetween } from '../data/history-store';
import { MonthCalendar } from './month-calendar';
import { text, workoutFacts } from './text';
import { useNow } from './use-now';

/** The finished workouts, one month at a time. */
export function HistoryScreen() {
  const now = useNow(60_000);
  /** Months before the current one. */
  const [back, setBack] = useState(0);
  const month = monthStart(now, -back);
  const workouts = useStored((db) => workoutsBetween(db, month, monthStart(month, 1)));
  const first = useStored(firstStart);

  return (
    <Screen inTabs>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={text.history} />
        <View style={styles.month}>
          <IconButton
            icon="back"
            accessibilityLabel={text.previousMonth}
            disabled={first === null || first >= month}
            onPress={() => setBack(back + 1)}
          />
          <AppText variant="heading" accessibilityRole="header" style={styles.name}>
            {monthName(month)}
          </AppText>
          <IconButton
            icon="next"
            accessibilityLabel={text.nextMonth}
            disabled={back === 0}
            onPress={() => setBack(back - 1)}
          />
        </View>
        <View style={styles.margin}>
          <MonthCalendar
            month={month}
            now={now}
            starts={workouts.map(({ startedAt }) => startedAt)}
          />
          <AppText variant="heading" accessibilityRole="header" style={styles.count}>
            {workouts.length > 0 ? text.monthCount(workouts.length) : text.monthEmpty}
          </AppText>
          {workouts.map(({ id, name, startedAt, finishedAt, setCount }) => (
            <ListRow
              key={id}
              title={name}
              detail={workoutFacts(dayName(startedAt), setCount, startedAt, finishedAt)}
              onPress={() => router.push({ pathname: '/workout/[id]', params: { id } })}
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  month: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: space.s },
  name: { flex: 1, textAlign: 'center' },
  margin: { paddingHorizontal: space.l },
  count: { paddingTop: space.xl },
});
