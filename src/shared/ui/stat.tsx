import { StyleSheet, View } from 'react-native';

import { space } from '@/shared/theme/tokens';

import { AppText } from './app-text';

interface Props {
  value: string;
  unit?: string;
  label: string;
}

/** Figure with its name below. Two or three in a row that can wrap. */
export function Stat({ value, unit, label }: Props) {
  return (
    <View accessible style={styles.stat}>
      <View style={styles.value}>
        <AppText variant="numeralL">{value}</AppText>
        {unit && <AppText variant="numeralM">{unit}</AppText>}
      </View>
      <AppText variant="caption" color="inkMuted">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { flexGrow: 1 },
  value: { alignItems: 'baseline', flexDirection: 'row', gap: space.xs },
});
