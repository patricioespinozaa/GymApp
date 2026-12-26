import { Pressable, StyleSheet, View } from 'react-native';

import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

interface Props {
  title: string;
  /** One line of facts under the title. */
  detail?: string;
  /** Figure on the right, such as "5,5 kg". */
  value?: string;
  /** What pressing it does. An arrow, if it opens another view. */
  icon?: IconName;
  /** Without it the row is only read, and has no icon. */
  onPress?: () => void;
}

/** Row of a list. The whole row is the touch area. */
export function ListRow({ title, detail, value, icon = 'next', onPress }: Props) {
  const { colors } = useTheme();
  const content = (
    <>
      <View style={styles.words}>
        <AppText variant="heading">{title}</AppText>
        {detail && (
          <AppText variant="caption" color="inkMuted">
            {detail}
          </AppText>
        )}
      </View>
      {value && <AppText variant="numeralM">{value}</AppText>}
      {onPress && <Icon name={icon} color="inkMuted" size={20} />}
    </>
  );
  const border = { borderBottomColor: colors.line };
  if (!onPress) return <View style={[styles.row, border]}>{content}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, border, pressed && { backgroundColor: colors.surface }]}
    >
      {content}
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
});
