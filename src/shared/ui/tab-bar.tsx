import { Pressable, StyleSheet, View } from 'react-native';

import { radius, size, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

export interface TabItem {
  key: string;
  label: string;
  icon: IconName;
}

interface Props {
  items: TabItem[];
  /** `key` of the tab on screen. */
  current: string;
  onSelect: (key: string) => void;
  /** Space in dp that the system bar takes below. */
  bottomInset?: number;
}

/** Main places of the app, in a bar that floats above the bottom edge. */
export function TabBar({ items, current, onSelect, bottomInset = 0 }: Props) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        { backgroundColor: colors.dock, borderColor: colors.line },
        { marginBottom: space.s + bottomInset },
      ]}
    >
      {items.map(({ key, label, icon }) => {
        const selected = key === current;
        return (
          <Pressable
            key={key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onSelect(key)}
            style={styles.tab}
          >
            {selected && <View style={[styles.light, { backgroundColor: colors.accentInk }]} />}
            <Icon name={icon} color={selected ? 'accentInk' : 'inkMuted'} />
            <AppText
              variant="caption"
              color={selected ? 'ink' : 'inkMuted'}
              maxFontSizeMultiplier={1.3}
              numberOfLines={1}
            >
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    borderRadius: radius.l,
    borderWidth: 1,
    flexDirection: 'row',
    marginHorizontal: space.m,
    marginTop: space.s,
    paddingHorizontal: space.s,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    gap: space.xs,
    justifyContent: 'center',
    minHeight: size.touchMain + space.m,
    paddingVertical: space.s,
  },
  light: {
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    height: 3,
    position: 'absolute',
    top: 0,
    width: 32,
  },
});
