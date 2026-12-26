import { Pressable, StyleSheet, View } from 'react-native';

import type { NumberKey } from '@/shared/lib/number-entry';
import { radius, size, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Icon } from './icon';

const rows: NumberKey[][] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  [',', '0', 'delete'],
];

const names: Partial<Record<NumberKey, string>> = { ',': 'Coma decimal', delete: 'Borrar' };

interface NumberPadProps {
  /** Without decimals the comma is not shown. */
  decimals: boolean;
  onKey: (key: NumberKey) => void;
}

/** Keys to type a number. `pressKey` in `shared/lib` says what each one does. */
export function NumberPad({ decimals, onKey }: NumberPadProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.pad}>
      {rows.map((row) => (
        <View key={row.join('')} style={styles.row}>
          {row.map((key) =>
            key === ',' && !decimals ? (
              <View key={key} style={styles.key} />
            ) : (
              <Pressable
                key={key}
                accessibilityRole="button"
                accessibilityLabel={names[key] ?? key}
                onPress={() => onKey(key)}
                style={({ pressed }) => [
                  styles.key,
                  { backgroundColor: pressed ? colors.surface : colors.surfaceRaised },
                ]}
              >
                {key === 'delete' ? (
                  <Icon name="delete" size={28} />
                ) : (
                  <AppText variant="numeralL">{key}</AppText>
                )}
              </Pressable>
            ),
          )}
        </View>
      ))}
    </View>
  );
}

interface ValueFieldProps {
  label: string;
  /** Text as typed. Empty shows a dash. */
  value: string;
  unit?: string;
  /** For forms with several values. */
  small?: boolean;
  /** Whether the number pad types here. */
  active: boolean;
  onPress: () => void;
}

/** Large value that the number pad edits. */
export function ValueField({ label, value, unit, small, active, onPress }: ValueFieldProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[label, value || 'vacío', unit].filter(Boolean).join(' ')}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[
        styles.field,
        small && styles.smallField,
        active
          ? { backgroundColor: colors.surfaceRaised, borderColor: colors.accentInk }
          : { backgroundColor: colors.surface, borderColor: colors.control },
      ]}
    >
      <AppText variant="caption" color="inkMuted">
        {label}
      </AppText>
      <View style={styles.value}>
        <AppText
          variant={small ? 'numeralL' : 'numeralXl'}
          numberOfLines={1}
          adjustsFontSizeToFit
          style={styles.figure}
        >
          {value || '–'}
        </AppText>
        {unit && (
          <AppText variant="numeralM" maxFontSizeMultiplier={1}>
            {unit}
          </AppText>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pad: { gap: space.s },
  row: { flexDirection: 'row', gap: space.s },
  key: {
    alignItems: 'center',
    borderRadius: radius.m,
    flex: 1,
    justifyContent: 'center',
    minHeight: size.key,
  },
  field: {
    borderRadius: radius.l,
    borderWidth: 2,
    flex: 1,
    paddingHorizontal: space.l,
    paddingVertical: space.m,
  },
  smallField: { paddingVertical: space.s },
  value: { alignItems: 'baseline', flexDirection: 'row', gap: space.xs },
  figure: { flexShrink: 1 },
});
