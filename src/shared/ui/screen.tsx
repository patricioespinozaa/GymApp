import type { ReactNode } from 'react';
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

interface Props {
  children: ReactNode;
  /** Stays at the bottom, within reach of the thumb, above the keyboard and the system bar. */
  footer?: ReactNode;
}

/** Ground of a view. What scrolls goes inside, and ends above the system bar by itself. */
export function Screen({ children, footer }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={[styles.screen, { backgroundColor: colors.bg }]}
    >
      {children}
      {footer && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + space.l }]}>{footer}</View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  footer: { gap: space.m, paddingHorizontal: space.l, paddingTop: space.m },
});
