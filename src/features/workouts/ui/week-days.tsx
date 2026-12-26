import { StyleSheet, View } from 'react-native';

import { WEEK_DAYS } from '@/shared/lib/dates';
import { radius, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';
import { AppText } from '@/shared/ui/app-text';
import { Icon } from '@/shared/ui/icon';

import { text } from './text';

interface Props {
  /** For each day from Monday. */
  trained: boolean[];
  /** Position of today, from 0. */
  today: number;
}

/** The week from Monday, with a lit block on the days trained and an edge on today. */
export function WeekDays({ trained, today }: Props) {
  const { colors } = useTheme();
  return (
    <View
      accessible
      accessibilityLabel={text.weekDays(WEEK_DAYS.filter((_, day) => trained[day]))}
      style={styles.row}
    >
      {WEEK_DAYS.map((name, day) => (
        <View key={name} style={styles.day}>
          <View
            style={[
              styles.block,
              { backgroundColor: colors.surface, borderColor: colors.surface },
              day === today && { borderColor: colors.accentInk },
              trained[day] && { backgroundColor: colors.accent },
            ]}
          >
            {trained[day] && <Icon name="check" color="onAccent" size={20} />}
          </View>
          <AppText
            variant="caption"
            color={day === today ? 'ink' : 'inkMuted'}
            maxFontSizeMultiplier={1.3}
          >
            {name[0].toUpperCase()}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.s },
  day: { alignItems: 'center', flex: 1, gap: space.xs },
  block: {
    alignItems: 'center',
    borderRadius: radius.s,
    borderWidth: 2,
    height: 52,
    justifyContent: 'center',
    width: '100%',
  },
});
