import { renderHook } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { palettes } from './tokens';
import { useTheme } from './use-theme';

describe('R-01: the theme follows the phone', () => {
  afterEach(() => jest.restoreAllMocks());

  test.each([
    ['dark', 'dark'],
    ['light', 'light'],
    [null, 'light'],
  ] as const)('phone in %s uses %s', async (phone, scheme) => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(phone as 'dark' | 'light');
    const { result } = await renderHook(() => useTheme());
    expect(result.current).toEqual({ scheme, colors: palettes[scheme] });
  });
});
