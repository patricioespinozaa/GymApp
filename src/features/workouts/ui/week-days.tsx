import { StyleSheet, View } from 'react-native';

import { WEEK_DAYS } from '@/shared/lib/dates';
import { radius, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';
import { AppText } from '@/shared/ui/app-text';
import { Icon } from '@/shared/ui/icon';

import { text } from './text';

/** The week from Monday, with a check on the days trained. */
export function WeekDays({ trained }: { trained: boolean[] }) {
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
              styles.dot,
              trained[day]
                ? { backgroundColor: colors.accent, borderColor: colors.accentInk }
                : { borderColor: colors.line },
            ]}
          >
            {trained[day] && <Icon name="check" color="onAccent" size={20} />}
          </View>
          <AppText variant="caption" color="inkMuted" maxFontSizeMultiplier={1.3}>
            {name[0].toUpperCase()}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', gap: space.xs },
  dot: {
    alignItems: 'center',
    borderRadius: radius.full,
    borderWidth: 2,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
});
