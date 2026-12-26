import { StyleSheet, View } from 'react-native';

import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

interface Props {
  /** How much of each part is done, from 0 to 1. */
  parts: number[];
}

/** One block for each part of something long. Decorative: the view says it in words too. */
export function ProgressStrip({ parts }: Props) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.row}
    >
      {parts.map((part, index) => (
        <View key={index} style={[styles.part, { backgroundColor: colors.surfaceRaised }]}>
          <View
            style={[styles.done, { backgroundColor: colors.accentInk, width: `${part * 100}%` }]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.xs },
  part: { borderRadius: 3, flex: 1, height: 6, overflow: 'hidden' },
  done: { height: 6 },
});
