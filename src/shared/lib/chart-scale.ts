/** Round numbers that cover the values, for the axis of a chart: from two to five of them. */
export function axisMarks(values: number[]): number[] {
  let [low, high] = [Math.min(...values), Math.max(...values)];
  if (low === high) {
    // Space above and below, so that a flat line stays in the middle.
    const around = Math.max(high / 10, 0.5);
    [low, high] = [Math.max(low - around, 0), high + around];
  }
  const span = high - low;
  // Nobody does half a repetition.
  const whole = values.every(Number.isInteger);
  const power = 10 ** Math.floor(Math.log10(span / 3));
  const step = [1, 2, 2.5, 5, 10].map((one) => one * power).find((one) => span / one <= 3 && (!whole || Number.isInteger(one)))!;
  const first = Math.floor(low / step);
  const last = Math.max(Math.ceil(high / step), first + 1);
  // Rounded, because 0,1 cannot be written exactly in binary.
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toFixed(6)));
}
