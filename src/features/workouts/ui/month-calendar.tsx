import { StyleSheet, View } from 'react-native';

import { dayIndex, dayStart, monthDays, WEEK_DAYS } from '@/shared/lib/dates';
import { radius, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';
import { AppText } from '@/shared/ui/app-text';

import { text } from './text';

interface Props {
  /** Any time of the month. */
  month: number;
  now: number;
  /** Times of the workouts of the month. */
  starts: number[];
}

/** A month from Monday, with the days trained. The list below it says which workouts. */
export function MonthCalendar({ month, now, starts }: Props) {
  const { colors } = useTheme();
  const trained = new Set(starts.map((time) => dayStart(time)));
  const days = monthDays(month);
  // Blank cells keep the days under their weekday, also in the last week.
  const before = dayIndex(days[0]);
  const cells = Array.from({ length: Math.ceil((before + days.length) / 7) * 7 }, (_, cell) =>
    days.at(cell - before) !== undefined && cell >= before ? days[cell - before] : null,
  );
  const weeks = Array.from({ length: cells.length / 7 }, (_, week) =>
    cells.slice(week * 7, week * 7 + 7),
  );
  const numbers = days.flatMap((day, index) => (trained.has(day) ? [index + 1] : []));

  return (
    <View accessible accessibilityLabel={text.trainedOn(numbers)} style={styles.calendar}>
      <View style={styles.week}>
        {WEEK_DAYS.map((name) => (
          <View key={name} style={styles.cell}>
            <AppText variant="caption" color="inkMuted" maxFontSizeMultiplier={1.3}>
              {name[0].toUpperCase()}
            </AppText>
          </View>
        ))}
      </View>
      {weeks.map((week, index) => (
        <View key={index} style={styles.week}>
          {week.map((day, place) => {
            const done = day !== null && trained.has(day);
            return (
              <View key={place} style={styles.cell}>
                <View
                  style={[
                    styles.day,
                    done && { backgroundColor: colors.accent, borderColor: colors.accent },
                    day === dayStart(now) && { borderColor: colors.accentInk },
                  ]}
                >
                  {day !== null && (
                    <AppText
                      variant={done ? 'label' : 'body'}
                      color={done ? 'onAccent' : 'inkMuted'}
                      maxFontSizeMultiplier={1.3}
                    >
                      {new Date(day).getDate()}
                    </AppText>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  calendar: { gap: space.xs },
  week: { flexDirection: 'row' },
  cell: { alignItems: 'center', flex: 1 },
  day: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: radius.s,
    borderWidth: 2,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
});
