import { useFonts } from 'expo-font';
import { NavigationBar } from 'expo-navigation-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, type ReactNode } from 'react';

import { fonts } from '@/shared/theme/fonts';
import { useTheme } from '@/shared/theme/use-theme';

SplashScreen.preventAutoHideAsync();

/** Loads the fonts behind the splash screen and gives the theme of the phone to the app. */
export function AppShell({ children }: { children: ReactNode }) {
  const { scheme, colors } = useTheme();
  const [loaded, error] = useFonts(fonts);

  // The app opens even if the fonts fail: the phone's font replaces them.
  const ready = loaded || error !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navigation = {
    ...base,
    colors: {
      ...base.colors,
      background: colors.bg,
      border: colors.line,
      card: colors.surface,
      primary: colors.accentInk,
      text: colors.ink,
    },
  };
  return (
    <ThemeProvider value={navigation}>
      <StatusBar style="auto" />
      <NavigationBar style="auto" />
      {children}
    </ThemeProvider>
  );
}
