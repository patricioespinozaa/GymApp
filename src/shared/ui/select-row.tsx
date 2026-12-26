import { Pressable, StyleSheet, View } from 'react-native';

import { radius, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Icon } from './icon';

interface Props {
  title: string;
  detail?: string;
  selected: boolean;
  /** Only one row of the list can be chosen. */
  single?: boolean;
  onToggle: () => void;
}

/** Row that is chosen or not. The whole row is the touch area. */
export function SelectRow({ title, detail, selected, single = false, onToggle }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole={single ? 'radio' : 'checkbox'}
      accessibilityState={{ checked: selected }}
      onPress={onToggle}
      style={({ pressed }) => [
        styles.row,
        { borderBottomColor: colors.line },
        pressed && { backgroundColor: colors.surface },
      ]}
    >
      <View style={styles.words}>
        <AppText variant="heading">{title}</AppText>
        {detail && (
          <AppText variant="caption" color="inkMuted">
            {detail}
          </AppText>
        )}
      </View>
      <View
        style={[
          styles.box,
          single && styles.round,
          selected
            ? { backgroundColor: colors.accent, borderColor: colors.accent }
            : { borderColor: colors.control },
        ]}
      >
        {selected && <Icon name="check" color="onAccent" size={20} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: space.m,
    minHeight: 72,
    paddingVertical: space.m,
  },
  words: { flex: 1, gap: 2 },
  box: {
    alignItems: 'center',
    borderRadius: radius.s,
    borderWidth: 2,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  round: { borderRadius: radius.full },
});
