import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';

import { lit, palettes, type Colors } from './tokens';

export interface Theme {
  scheme: 'dark' | 'light';
  colors: Colors;
}

/** Whether the component is inside the lit panel. */
export const LitContext = createContext(false);

const litPalettes = {
  dark: { ...palettes.dark, inkMuted: lit.dark.inkMuted, danger: lit.dark.danger },
  light: { ...palettes.light, inkMuted: lit.light.inkMuted, danger: lit.light.danger },
};

/** Theme that matches the phone, and the ground it is on. Light when the phone does not say. */
export function useTheme(): Theme {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const onLit = useContext(LitContext);
  return { scheme, colors: (onLit ? litPalettes : palettes)[scheme] };
}
