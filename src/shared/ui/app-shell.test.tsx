import { render, screen } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import { NavigationBar } from 'expo-navigation-bar';
import * as SplashScreen from 'expo-splash-screen';
import { Text } from 'react-native';

import { AppShell } from './app-shell';

jest.mock('expo-font', () => ({ useFonts: jest.fn() }));
jest.mock('expo-navigation-bar', () => ({ NavigationBar: jest.fn(() => null) }));
jest.mock('expo-splash-screen', () => ({
  hideAsync: jest.fn(),
  preventAutoHideAsync: jest.fn(),
}));

function renderWith(loaded: boolean, error: Error | null) {
  jest.mocked(useFonts).mockReturnValue([loaded, error]);
  return render(
    <AppShell>
      <Text>Hoy</Text>
    </AppShell>,
  );
}

beforeEach(() => jest.mocked(SplashScreen.hideAsync).mockClear());

test('R-03: the splash screen stays while the fonts load', async () => {
  await renderWith(false, null);
  expect(screen.queryByText('Hoy')).toBeNull();
  expect(SplashScreen.hideAsync).not.toHaveBeenCalled();
});

test.each([
  ['load', true, null],
  ['fail', false, new Error('unreadable file')],
])('R-03: the app opens when the fonts %s', async (_, loaded, error) => {
  await renderWith(loaded, error);
  expect(screen.getByText('Hoy')).toBeTruthy();
  expect(SplashScreen.hideAsync).toHaveBeenCalledTimes(1);
});

test('R-01: the navigation bar follows the theme of the phone', async () => {
  await renderWith(true, null);
  expect(jest.mocked(NavigationBar).mock.lastCall?.[0]).toEqual({ style: 'auto' });
});
