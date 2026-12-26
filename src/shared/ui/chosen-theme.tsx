import { useLayoutEffect } from 'react';
import { Appearance, Platform } from 'react-native';

import { useSetting } from '@/shared/platform/settings';

/** Tells the phone the theme of the app, so that dialogs and the keyboard have it too. */
export function ChosenTheme() {
  const theme = useSetting('theme');
  useLayoutEffect(() => {
    // The web export, which is used to look at the views, always follows the browser.
    if (Platform.OS !== 'web') Appearance.setColorScheme(theme);
  }, [theme]);
  return null;
}
