import { Pressable, StyleSheet } from 'react-native';

import { radius, size, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
}

/** Filters a list by one value. */
export function Chip({ label, selected, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? colors.ink : colors.surfaceRaised }]}
    >
      <AppText variant="label" color={selected ? 'bg' : 'ink'}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    borderRadius: radius.full,
    justifyContent: 'center',
    minHeight: size.touch,
    minWidth: size.touch,
    paddingHorizontal: space.l,
    paddingVertical: space.s,
  },
});
