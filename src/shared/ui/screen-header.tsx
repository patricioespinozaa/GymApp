import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { space } from '@/shared/theme/tokens';

import { AppText } from './app-text';
import { IconButton } from './button';

interface Props {
  title: string;
  /** Small line above the title: the date, or what the view belongs to. */
  caption?: string;
  /** Only in views opened from another one. */
  onBack?: () => void;
  /** Title next to the back button, for views that need the height. */
  compact?: boolean;
  /** Buttons on the right. */
  children?: ReactNode;
}

/** Top of a view, below the status bar. The title can take several lines. */
export function ScreenHeader({ title, caption, onBack, compact, children }: Props) {
  const insets = useSafeAreaInsets();
  const words = (
    <View accessible accessibilityRole="header" style={styles.words}>
      {caption && (
        <AppText variant="caption" color="inkMuted">
          {caption}
        </AppText>
      )}
      <AppText variant={compact ? 'numeralM' : 'title'}>{title}</AppText>
    </View>
  );
  return (
    <View style={{ paddingTop: insets.top + (onBack ? space.s : space.l) }}>
      {onBack && (
        <View style={styles.bar}>
          <IconButton icon="back" accessibilityLabel="Volver" onPress={onBack} />
          {compact && words}
          <View style={styles.actions}>{children}</View>
        </View>
      )}
      {!compact && (
        <View style={styles.titleRow}>
          {words}
          {!onBack && children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: space.xs,
    paddingRight: space.s,
  },
  actions: { flexDirection: 'row' },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 48,
    paddingBottom: space.m,
    paddingLeft: space.l,
    paddingRight: space.s,
  },
  words: { flex: 1 },
});
