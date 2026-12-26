import { formatNumber } from './format';
import { parseEntry } from './number-entry';

export type WeightUnit = 'kg' | 'lb';

const KG_PER_LB = 0.45359237;

/** With the two decimals that are shown. */
const rounded = (value: number) => Math.round(value * 100) / 100;

/** Every weight is saved in kilograms. This is only to show it. */
export function inUnit(kilograms: number, unit: WeightUnit): number {
  return rounded(unit === 'kg' ? kilograms : kilograms / KG_PER_LB);
}

/**
 * How much heavier `a` is than `b`, in kilograms. Two weights that are shown the same are the
 * same: 5,5 kg typed as 12,13 lb is saved as 5,502 kg. In SQL, use `round(weight_kg, 2)`.
 */
export function weightDifference(a: number, b: number): number {
  return rounded(rounded(a) - rounded(b));
}

/** Without the unit: "5,5". */
export function formatWeight(kilograms: number, unit: WeightUnit): string {
  return formatNumber(inUnit(kilograms, unit));
}

/**
 * Kilograms of a typed text, or `null` without weight or with 0. `saved` is the weight before
 * typing: if the text still shows it, it comes back as it was, without the error of rounding.
 */
export function readWeight(
  text: string,
  unit: WeightUnit,
  saved: number | null,
): number | null {
  if (saved !== null && text === formatWeight(saved, unit)) return saved;
  const value = parseEntry(text);
  if (!value) return null;
  return unit === 'kg' ? value : value * KG_PER_LB;
}
