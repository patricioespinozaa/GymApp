import { Pressable, StyleSheet, View } from 'react-native';

import { radius, size, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Icon } from './icon';

/** `failed`: the set could not be saved and its values are kept. */
export type SetState = 'pending' | 'current' | 'done' | 'failed';

/** Growth of the text in the columns, so that a weight such as "12,25" fits in its own. */
const COLUMN_GROWTH = 1.3;

const text = {
  set: 'Serie',
  previous: 'Anterior',
  number: (set: number) => `Serie ${set}`,
  current: (set: number) => `Serie ${set}, en curso`,
  done: (set: number) => `Serie ${set} hecha`,
  failed: 'No se guardó. Toca la casilla para reintentar.',
};

/** Names of the columns above the rows of an exercise. */
export function SetHeader({ columns }: { columns: [string, string] }) {
  return (
    <View style={[styles.row, styles.header]}>
      <AppText
        variant="caption"
        color="inkMuted"
        maxFontSizeMultiplier={COLUMN_GROWTH}
        style={styles.number}
      >
        {text.set}
      </AppText>
      <AppText
        variant="caption"
        color="inkMuted"
        maxFontSizeMultiplier={COLUMN_GROWTH}
        style={styles.previous}
      >
        {text.previous}
      </AppText>
      {columns.map((name) => (
        <AppText
          key={name}
          variant="caption"
          color="inkMuted"
          maxFontSizeMultiplier={COLUMN_GROWTH}
          style={styles.valueText}
        >
          {name}
        </AppText>
      ))}
      <View style={styles.check} />
    </View>
  );
}

export interface SetValue {
  /** What it measures, for the screen reader: "Peso, 5,5 kg". */
  label: string;
  text: string;
}

interface SetRowProps {
  /** Position in the exercise, from 1. */
  number: number;
  /** Result of the last time, such as "5,5 × 10", or a dash. */
  previous: string;
  values: [SetValue, SetValue];
  state: SetState;
  /** Opens the number pad on the first or the second value. */
  onEdit: (index: 0 | 1) => void;
  onToggle: () => void;
}

/** One set of an exercise. It saves nothing: `onToggle` does. */
export function SetRow({ number, previous, values, state, onEdit, onToggle }: SetRowProps) {
  const { colors } = useTheme();
  const done = state === 'done';
  return (
    <View style={done && { backgroundColor: colors.accentSoft }}>
      {state === 'current' && (
        <View testID="current-mark" style={[styles.mark, { backgroundColor: colors.accentInk }]} />
      )}
      <View style={styles.row}>
        <AppText
          variant="numeralM"
          accessibilityLabel={state === 'current' ? text.current(number) : text.number(number)}
          maxFontSizeMultiplier={COLUMN_GROWTH}
          style={styles.number}
        >
          {number}
        </AppText>
        <AppText variant="caption" color="inkMuted" style={styles.previous}>
          {previous}
        </AppText>
        {values.map((value, index) => (
          <Pressable
            key={index}
            accessibilityRole="button"
            accessibilityLabel={value.label}
            onPress={() => onEdit(index as 0 | 1)}
            style={[
              styles.value,
              state === 'current' && { backgroundColor: colors.surfaceRaised },
            ]}
          >
            <AppText
              variant="numeralM"
              maxFontSizeMultiplier={COLUMN_GROWTH}
              color={state === 'pending' ? 'inkMuted' : 'ink'}
              style={styles.valueText}
            >
              {value.text}
            </AppText>
          </Pressable>
        ))}
        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={text.done(number)}
          accessibilityState={{ checked: done }}
          onPress={onToggle}
          style={[styles.check, styles.checkArea]}
        >
          <View
            style={[
              styles.box,
              done
                ? { backgroundColor: colors.accent, borderColor: colors.accentInk }
                : { borderColor: colors.control },
            ]}
          >
            {done && <Icon name="check" color="onAccent" size={20} />}
          </View>
        </Pressable>
      </View>
      {state === 'failed' && (
        <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
          <Icon name="alert" color="danger" size={20} />
          <AppText variant="caption" color="danger" style={styles.errorText}>
            {text.failed}
          </AppText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space.xs,
    minHeight: size.key,
    paddingLeft: space.l,
    paddingRight: space.s,
  },
  mark: { bottom: 0, left: 0, position: 'absolute', top: 0, width: space.xs },
  header: { minHeight: 32 },
  number: { minWidth: 36 },
  previous: { flex: 1 },
  value: {
    borderRadius: radius.s,
    justifyContent: 'center',
    minHeight: size.touch,
    minWidth: 60,
  },
  valueText: { minWidth: 60, textAlign: 'center' },
  check: { alignItems: 'center', justifyContent: 'center', width: size.touch },
  checkArea: { height: size.touch },
  box: {
    alignItems: 'center',
    borderRadius: radius.s,
    borderWidth: 2,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  error: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space.s,
    paddingBottom: space.m,
    paddingHorizontal: space.l,
  },
  errorText: { flex: 1 },
});
