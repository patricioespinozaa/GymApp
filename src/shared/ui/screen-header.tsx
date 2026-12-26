import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { space } from '@/shared/theme/tokens';

import { AppText } from './app-text';
import { IconButton } from './button';

interface Props {
  title: string;
  /** Only in views opened from another one. */
  onBack?: () => void;
  /** Title next to the back button, for views that need the height. */
  compact?: boolean;
  /** Buttons on the right. */
  children?: ReactNode;
}

/** Top of a view, below the status bar. The title can take several lines. */
export function ScreenHeader({ title, onBack, compact, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top + space.s }}>
      {onBack && (
        <View style={styles.bar}>
          <IconButton icon="back" accessibilityLabel="Volver" onPress={onBack} />
          {compact && (
            <AppText variant="heading" accessibilityRole="header" style={styles.title}>
              {title}
            </AppText>
          )}
          <View style={styles.actions}>{children}</View>
        </View>
      )}
      {!compact && (
        <View style={styles.titleRow}>
          <AppText variant="title" accessibilityRole="header" style={styles.title}>
            {title}
          </AppText>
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
    paddingHorizontal: space.xs,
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
  title: { flex: 1 },
});
