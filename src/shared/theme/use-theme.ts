import { useColorScheme } from 'react-native';

import { palettes, type Colors } from './tokens';

export interface Theme {
  scheme: 'dark' | 'light';
  colors: Colors;
}

/** Theme that matches the phone. Light when the phone does not say. */
export function useTheme(): Theme {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return { scheme, colors: palettes[scheme] };
}
