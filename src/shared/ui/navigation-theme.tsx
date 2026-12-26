import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import type { ReactNode } from 'react';

import { useTheme } from '@/shared/theme/use-theme';

/** Gives the colors of the theme to what the navigator draws, such as the ground of a view. */
export function NavigationTheme({ children }: { children: ReactNode }) {
  const { scheme, colors } = useTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navigation = {
    ...base,
    colors: {
      ...base.colors,
      background: colors.bg,
      border: colors.line,
      card: colors.dock,
      primary: colors.accentInk,
      text: colors.ink,
    },
  };
  return <ThemeProvider value={navigation}>{children}</ThemeProvider>;
}
