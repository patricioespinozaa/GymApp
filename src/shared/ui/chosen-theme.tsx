import { useLayoutEffect, type ReactNode } from 'react';
import { Appearance, Platform } from 'react-native';

import { useSetting } from '@/shared/platform/settings';
import { SchemeContext } from '@/shared/theme/use-theme';

import { NavigationTheme } from './navigation-theme';

/**
 * Gives the theme of the user to the views inside, from the first time they are drawn. The
 * phone gets it too, for the dialogs, the keyboard and the system bars, but answers later.
 */
export function ChosenTheme({ children }: { children: ReactNode }) {
  const theme = useSetting('theme');
  useLayoutEffect(() => {
    // The web export, which is used to look at the views, does not have it.
    if (Platform.OS !== 'web') Appearance.setColorScheme(theme);
  }, [theme]);
  return (
    <SchemeContext value={theme === 'auto' ? null : theme}>
      <NavigationTheme>{children}</NavigationTheme>
    </SchemeContext>
  );
}
