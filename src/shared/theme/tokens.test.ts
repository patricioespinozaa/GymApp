import { lit, palettes, type ColorName } from './tokens';

/** Relative luminance as WCAG 2 defines it. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

const pairs: [ColorName, ColorName[], number][] = [
  ['ink', ['bg', 'dock', 'surface', 'surfaceRaised'], 4.5],
  ['inkMuted', ['bg', 'dock', 'surface', 'surfaceRaised'], 4.5],
  ['accentInk', ['bg', 'dock', 'surface'], 4.5],
  ['danger', ['bg', 'surface'], 4.5],
  ['onAccent', ['accent'], 4.5],
  ['control', ['bg', 'surface', 'surfaceRaised'], 3],
];

/** `front` over `back` with some opacity. */
function mix(front: string, back: string, opacity: number): string {
  const channels = [1, 3, 5].map((start) => {
    const [a, b] = [front, back].map((hex) => parseInt(hex.slice(start, start + 2), 16));
    return Math.round(a * opacity + b * (1 - opacity));
  });
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

describe.each(['dark', 'light'] as const)('R-02: contrast in the %s theme', (scheme) => {
  const cases = pairs.flatMap(([front, grounds, least]) =>
    grounds.map((ground) => ({ front, ground, least })),
  );

  test.each(cases)('$front on $ground is at least $least', ({ front, ground, least }) => {
    const colors = palettes[scheme];
    expect(contrast(colors[front], colors[ground])).toBeGreaterThanOrEqual(least);
  });

  test('what is left in a progress strip can be seen', () => {
    for (const ground of [palettes[scheme].bg, lit[scheme].ground[1]]) {
      expect(contrast(palettes[scheme].track, ground)).toBeGreaterThanOrEqual(1.5);
    }
    expect(contrast(palettes[scheme].track, palettes[scheme].accentInk)).toBeGreaterThanOrEqual(3);
  });

  test.each(['ink', 'inkMuted', 'accentInk', 'danger'] as const)(
    '%s on the clearest part of the lit panel is at least 4.5',
    (front) => {
      const { ground, glow, strength, inkMuted, danger } = lit[scheme];
      const colors = { ...palettes[scheme], inkMuted, danger };
      expect(contrast(colors[front], mix(glow, ground[0], strength))).toBeGreaterThanOrEqual(4.5);
    },
  );
});
