import { StyleSheet, View } from 'react-native';

import { formatClock } from '@/shared/lib/format';
import { radius, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Button } from './button';

/** Seconds that each press adds or takes away. */
const STEP = 15;

interface Props {
  /** Seconds left and seconds of the whole rest. */
  left: number;
  total: number;
  /** Called with the seconds to add, negative to take away. */
  onAdjust: (seconds: number) => void;
  onSkip: () => void;
}

/** Rest between sets, in a bar that floats at the bottom. It does not count: the caller passes the time. */
export function RestTimer({ left, total, onAdjust, onSkip }: Props) {
  const { colors } = useTheme();
  const share = total > 0 ? Math.min(Math.max(left / total, 0), 1) : 0;
  return (
    <View style={[styles.dock, { backgroundColor: colors.dock, borderColor: colors.line }]}>
      <View style={styles.track}>
        <View
          style={[styles.track, { backgroundColor: colors.accentInk, width: `${share * 100}%` }]}
        />
      </View>
      <View style={styles.row}>
        <View accessible accessibilityRole="timer" style={styles.time}>
          <AppText variant="caption" color="inkMuted">
            Descanso
          </AppText>
          <AppText variant="numeralL">{formatClock(left)}</AppText>
        </View>
        <Button
          kind="secondary"
          label={`−${STEP}`}
          accessibilityLabel={`Quitar ${STEP} segundos`}
          onPress={() => onAdjust(-STEP)}
        />
        <Button
          kind="secondary"
          label={`+${STEP}`}
          accessibilityLabel={`Agregar ${STEP} segundos`}
          onPress={() => onAdjust(STEP)}
        />
        <Button kind="quiet" label="Saltar" onPress={onSkip} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    borderRadius: radius.l,
    borderWidth: 1,
    margin: space.s,
    marginHorizontal: space.m,
    overflow: 'hidden',
  },
  track: { height: 3 },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.s,
    padding: space.m,
    paddingLeft: 20,
  },
  time: { flexGrow: 1 },
});
