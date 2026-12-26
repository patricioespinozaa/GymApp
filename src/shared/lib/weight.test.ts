import { formatWeight, inUnit, readWeight, weightDifference } from './weight';

test('R-35: a weight in each unit', () => {
  expect(formatWeight(5.5, 'kg')).toBe('5,5');
  expect(formatWeight(5.5, 'lb')).toBe('12,13');
  expect(inUnit(20, 'kg')).toBe(20);
});

test('R-35: what is typed in pounds is shown as it was typed', () => {
  for (const typed of ['45', '2,5', '0,01', '9999,99']) {
    expect(formatWeight(readWeight(typed, 'lb', null)!, 'lb')).toBe(typed);
  }
});

test('R-35: a weight that was not changed stays as it was', () => {
  expect(readWeight('12,13', 'lb', 5.5)).toBe(5.5);
  const pounds = readWeight('45', 'lb', null)!;
  expect(readWeight(formatWeight(pounds, 'kg'), 'kg', pounds)).toBe(pounds);
  expect(readWeight('6', 'kg', 5.5)).toBe(6);
});

test('R-35: weights that are shown the same are the same', () => {
  const typed = readWeight('12,13', 'lb', null)!;
  expect(typed).toBeGreaterThan(5.5);
  expect(weightDifference(typed, 5.5)).toBe(0);
  expect(weightDifference(5.51, 5.5)).toBe(0.01);
  // Without rounding, this is 74.99999999999999.
  expect(inUnit(readWeight('75', 'lb', null)!, 'lb')).toBe(75);
});

test('no weight and 0 are the same', () => {
  expect(readWeight('', 'kg', 5.5)).toBeNull();
  expect(readWeight('0', 'lb', null)).toBeNull();
});
