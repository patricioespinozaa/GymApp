export type NumberKey =
  | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | ',' | 'delete';

export interface NumberFormat {
  /** Most digits before the comma. */
  integers: number;
  /** Most digits after the comma. With 0 the comma does nothing. */
  decimals: number;
}

/** Up to 9999,99 kg. */
export const WEIGHT: NumberFormat = { integers: 4, decimals: 2 };
/** Up to 999 repetitions. */
export const REPS: NumberFormat = { integers: 3, decimals: 0 };

/**
 * Text that results from pressing a key. The text may be unfinished, such as "7,".
 * A key that would leave a value that is not valid returns the same text.
 */
export function pressKey(text: string, key: NumberKey, format: NumberFormat): string {
  if (key === 'delete') return text.slice(0, -1);
  if (key === ',') {
    if (format.decimals === 0 || text.includes(',')) return text;
    return `${text || '0'},`;
  }
  const next = text === '0' ? key : text + key;
  const [integers, decimals = ''] = next.split(',');
  const fits = integers.length <= format.integers && decimals.length <= format.decimals;
  return fits ? next : text;
}

/** Number that a typed text stands for, or `null` if it is empty. "7," is 7. */
export function parseEntry(text: string): number | null {
  return text === '' ? null : Number(text.replace(',', '.'));
}
