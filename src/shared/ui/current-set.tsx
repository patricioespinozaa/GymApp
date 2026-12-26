import { Pressable, StyleSheet, View } from 'react-native';

import { size, space } from '@/shared/theme/tokens';

import { AppText } from './app-text';
import { Button } from './button';
import { FieldError } from './field-error';
import { LitPanel } from './panel';

const text = {
  title: (set: number, total: number) => `Serie ${set} de ${total}`,
  previous: (effort: string) => `antes ${effort}`,
  mark: 'Marcar serie',
  failed: 'No se guardó. Toca «Marcar serie» para reintentar.',
};

export interface SetValue {
  /** What it measures, for the screen reader: "Peso, 5,5 kg". */
  label: string;
  text: string;
  unit?: string;
}

interface Props {
  /** Position in the exercise, from 1, and sets of the exercise. */
  number: number;
  total: number;
  /** Result of the last time, if there is one. */
  previous?: string;
  /** Weight, and repetitions or seconds. */
  values: [SetValue, SetValue];
  /** The set could not be saved. Its values are kept. */
  failed: boolean;
  /** Opens the number pad on the first or the second value. */
  onEdit: (index: 0 | 1) => void;
  onMark: () => void;
}

/** The set to do now. It saves nothing: `onMark` does. */
export function CurrentSet({ number, total, previous, values, failed, onEdit, onMark }: Props) {
  const value = (index: 0 | 1) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={values[index].label}
      onPress={() => onEdit(index)}
      style={styles.value}
    >
      <AppText variant="numeralXl" numberOfLines={1} adjustsFontSizeToFit style={styles.figure}>
        {values[index].text}
      </AppText>
      {values[index].unit && (
        <AppText variant="numeralM" maxFontSizeMultiplier={1}>
          {values[index].unit}
        </AppText>
      )}
    </Pressable>
  );
  return (
    <LitPanel style={styles.panel}>
      <View style={styles.top}>
        <AppText variant="caption" color="accentInk">
          {text.title(number, total)}
        </AppText>
        {previous && (
          <AppText variant="caption" color="inkMuted">
            {text.previous(previous)}
          </AppText>
        )}
      </View>
      <View style={styles.values}>
        {value(0)}
        <AppText variant="numeralL" color="inkMuted" maxFontSizeMultiplier={1}>
          ×
        </AppText>
        {value(1)}
      </View>
      {failed && <FieldError message={text.failed} />}
      <Button label={text.mark} icon="check" onPress={onMark} />
    </LitPanel>
  );
}

const styles = StyleSheet.create({
  panel: { gap: space.s, padding: 20 },
  top: {
    columnGap: space.m,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  values: { alignItems: 'center', flexDirection: 'row', gap: space.m },
  value: {
    alignItems: 'baseline',
    flexDirection: 'row',
    flexShrink: 1,
    gap: space.xs,
    minHeight: size.touch,
    minWidth: size.touch,
  },
  figure: { flexShrink: 1 },
});
