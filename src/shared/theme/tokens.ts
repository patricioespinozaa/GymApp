/**
 * Values of the GymApp design system. Sizes are in dp. Change them in the design first:
 * docs/features/F0001-design-system.md.
 */

const dark = {
  /** Page background. */
  bg: '#131313',
  /** Panels and docked bars, on `bg`. */
  surface: '#1E1E1D',
  /** Keys, secondary buttons and fields. */
  surfaceRaised: '#2B2B29',
  /** Hairlines between rows. Decorative: never the edge of a control. */
  line: '#3A3A37',
  /** Edges of controls. */
  control: '#80807B',
  ink: '#F3F2EE',
  inkMuted: '#B0AFA9',
  /** Main action and finished sets. A fill, never text. */
  accent: '#F5B820',
  onAccent: '#171612',
  /** Accent as text, icon or chart line. */
  accentInk: '#F5B820',
  /** Ground of a finished set. */
  accentSoft: '#33290F',
  /** Errors and deletions, always with words. */
  danger: '#FF9A86',
};

export type Colors = typeof dark;
export type ColorName = keyof Colors;

const light: Colors = {
  bg: '#F1F1EF',
  surface: '#FFFFFF',
  surfaceRaised: '#E5E5E2',
  line: '#D3D3CE',
  control: '#74746F',
  ink: '#1A1A19',
  inkMuted: '#575753',
  accent: '#F5B820',
  onAccent: '#171612',
  accentInk: '#7A5600',
  accentSoft: '#FBECC4',
  danger: '#A3301A',
};

export const palettes = { dark, light };

export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 };

export const radius = { s: 6, m: 12, full: 999 };

/** Smallest heights: any control, the main action, and number keys and set rows. */
export const size = { touch: 48, touchMain: 56, key: 60 };

const tabular = { fontVariant: ['tabular-nums' as const] };

/** Each weight is a font of its own, so styles never set `fontWeight`. */
export const type = {
  numeralXl: { fontFamily: 'BarlowCondensed_600SemiBold', fontSize: 72, lineHeight: 76, ...tabular },
  numeralL: { fontFamily: 'BarlowCondensed_600SemiBold', fontSize: 36, lineHeight: 40, ...tabular },
  numeralM: { fontFamily: 'BarlowCondensed_600SemiBold', fontSize: 24, lineHeight: 28, ...tabular },
  title: { fontFamily: 'BarlowCondensed_600SemiBold', fontSize: 34, lineHeight: 38 },
  heading: { fontFamily: 'Barlow_600SemiBold', fontSize: 18, lineHeight: 24 },
  body: { fontFamily: 'Barlow_400Regular', fontSize: 16, lineHeight: 24 },
  label: { fontFamily: 'Barlow_600SemiBold', fontSize: 16, lineHeight: 20 },
  caption: { fontFamily: 'Barlow_500Medium', fontSize: 14, lineHeight: 20 },
};

export type TextVariant = keyof typeof type;
