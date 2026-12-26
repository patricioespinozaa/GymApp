/**
 * Values of the GymApp design system. Sizes are in dp. Change them in the design first:
 * docs/features/F0004-warm-look.md.
 */

const dark = {
  /** Page background: ebony. */
  bg: '#1F1814',
  /** Bars that float over the page: matte black. */
  dock: '#1A1A1A',
  /** Panels, on `bg`. */
  surface: '#2C1F18',
  /** Keys, secondary buttons and fields: dark chocolate. */
  surfaceRaised: '#3E2A20',
  /** Hairlines between rows. Decorative: never the edge of a control. */
  line: '#46342A',
  /** What is left in a progress strip. */
  track: '#6E5746',
  /** Edges of controls. */
  control: '#9C8778',
  ink: '#F8EFE5',
  inkMuted: '#C6B5A6',
  /** Main action and finished sets: warm light. A fill, never text. */
  accent: '#FFD9A8',
  onAccent: '#1F1814',
  /** Accent as text, icon or chart line. */
  accentInk: '#FFD9A8',
  /** Errors and deletions, always with words. */
  danger: '#FFA491',
};

export type Colors = typeof dark;
export type ColorName = keyof Colors;

const light: Colors = {
  bg: '#F5EDE3',
  dock: '#FFFCF7',
  surface: '#FFFCF7',
  surfaceRaised: '#E8DACA',
  line: '#D9C9B8',
  track: '#C9B19A',
  control: '#7D6858',
  ink: '#1F1814',
  inkMuted: '#66513F',
  accent: '#3E2A20',
  onAccent: '#FFD9A8',
  accentInk: '#7A4A1C',
  danger: '#A3301A',
};

export const palettes = { dark, light };

/** Ground of the panel that says what to do now, lit from its top edge. */
export const lit = {
  dark: {
    /** From top to bottom. */
    ground: ['#46301F', '#3E2A20', '#33231B'],
    glow: '#FFD9A8',
    /** Opacity of the glow at the top edge. */
    strength: 0.2,
    strip: '#FFD9A8',
    /** Colors that change inside the panel, which is clearer than the others. */
    inkMuted: '#E3D5C7',
    danger: '#FFC4B8',
  },
  light: {
    ground: ['#FFFCF7', '#FFFCF7', '#FFFCF7'],
    glow: '#FFD9A8',
    strength: 0.75,
    strip: '#E9A85C',
    inkMuted: '#66513F',
    danger: '#A3301A',
  },
};

export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 };

export const radius = { s: 10, m: 16, l: 24, full: 999 };

/** Smallest heights: any control, the main action, and number keys and set rows. */
export const size = { touch: 48, touchMain: 56, key: 60 };

const tabular = { fontVariant: ['tabular-nums' as const] };

/** Each weight is a font of its own, so styles never set `fontWeight`. */
export const type = {
  numeralXl: { fontFamily: 'Saira_300Light', fontSize: 64, lineHeight: 72, letterSpacing: -2, ...tabular },
  numeralL: { fontFamily: 'Saira_400Regular', fontSize: 34, lineHeight: 40, ...tabular },
  numeralM: { fontFamily: 'Saira_500Medium', fontSize: 22, lineHeight: 28, ...tabular },
  title: { fontFamily: 'Saira_500Medium', fontSize: 30, lineHeight: 36 },
  heading: { fontFamily: 'SairaSemiCondensed_600SemiBold', fontSize: 18, lineHeight: 24 },
  body: { fontFamily: 'SairaSemiCondensed_400Regular', fontSize: 16, lineHeight: 24 },
  label: { fontFamily: 'SairaSemiCondensed_600SemiBold', fontSize: 17, lineHeight: 20 },
  caption: { fontFamily: 'SairaSemiCondensed_500Medium', fontSize: 14, lineHeight: 20 },
};

export type TextVariant = keyof typeof type;
