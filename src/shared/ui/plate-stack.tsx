import { StyleSheet, View } from 'react-native';

import { formatWeight, type WeightUnit } from '@/shared/lib/weight';
import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';

/** Height in dp of a plate: a base, plus a step per kilogram up to the tallest. */
function plateHeight(kilograms: number): number {
  return Math.min(20 + kilograms * 16, 60);
}

/** "5 + 2,5 + 2,5", or "8 × 2,5" from three equal ones on. `plates` come sorted. */
function inWords(plates: number[], unit: WeightUnit): string {
  return [...new Set(plates)]
    .flatMap((plate) => {
      const same = plates.filter((one) => one === plate).length;
      const weight = formatWeight(plate, unit);
      return same > 2 ? [`${same} × ${weight}`] : Array<string>(same).fill(weight);
    })
    .join(' + ');
}

interface Props {
  /** Plates on one end of the dumbbell, in kilograms, heaviest first. */
  plates: number[];
  /** Unit of the words. */
  unit: WeightUnit;
}

/** Drawing of the plates to load on each end, with their weights in words. */
export function PlateStack({ plates, unit }: Props) {
  const { colors } = useTheme();
  const words = plates.length > 0
      ? inWords(plates, unit)
      : 'ninguno';
  return (
    <View style={styles.row}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.drawing}
      >
        <View style={[styles.bar, styles.inner, { backgroundColor: colors.control }]} />
        {plates.map((plate, index) => (
          <View
            key={index}
            style={[styles.plate, { backgroundColor: colors.ink, height: plateHeight(plate) }]}
          />
        ))}
        <View style={[styles.bar, styles.outer, { backgroundColor: colors.control }]} />
      </View>
      <AppText style={styles.words}>Discos por lado: {words}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: space.l },
  drawing: { alignItems: 'center', flexDirection: 'row', gap: 3, height: 60, maxWidth: 160, overflow: 'hidden' },
  bar: { height: 8 },
  inner: { width: 20 },
  outer: { width: 10 },
  // Many plates get thinner, so that the words have their place.
  plate: { borderRadius: 3, flexShrink: 1, minWidth: 2, width: 12 },
  words: { flex: 1 },
});
