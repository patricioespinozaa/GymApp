/** Number with a decimal comma and up to two decimals: 5.5 → "5,5". */
export function formatNumber(value: number): string {
  return String(Math.round(value * 100) / 100).replace('.', ',');
}

/** Seconds as minutes and seconds: 84 → "1:24". Parts of a second count as a whole one. */
export function formatClock(seconds: number): string {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
