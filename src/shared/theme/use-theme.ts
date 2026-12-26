import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';

import { lit, palettes, type Colors } from './tokens';

export interface Theme {
  scheme: 'dark' | 'light';
  colors: Colors;
}

/** Theme that the user chose. `null` to follow the phone. */
export const SchemeContext = createContext<Theme['scheme'] | null>(null);

/** Whether the component is inside the lit panel. */
export const LitContext = createContext(false);

const litPalettes = {
  dark: { ...palettes.dark, inkMuted: lit.dark.inkMuted, danger: lit.dark.danger },
  light: { ...palettes.light, inkMuted: lit.light.inkMuted, danger: lit.light.danger },
};

/** Theme of the user or of the phone, and the ground it is on. Light if the phone does not say. */
export function useTheme(): Theme {
  const phone = useColorScheme() === 'dark' ? 'dark' : 'light';
  const scheme = useContext(SchemeContext) ?? phone;
  const onLit = useContext(LitContext);
  return { scheme, colors: (onLit ? litPalettes : palettes)[scheme] };
}
