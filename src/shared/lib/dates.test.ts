import { longDate, recentDate, weekStart } from './dates';

const at = (day: number, hour = 12) => new Date(2026, 11, day, hour).getTime();

test('a date in words', () => {
  expect(longDate(at(31))).toBe('Jueves 31 de diciembre');
});

test.each([
  [31, 'Hoy'],
  [30, 'Ayer'],
  [29, 'Martes'],
  [25, 'Viernes'],
  [24, '24 de diciembre'],
])('December %i seen from the 31st is "%s"', (day, expected) => {
  expect(recentDate(at(day, 23), at(31, 1))).toBe(expected);
});

test.each([28, 31])('the week of December %i starts on Monday the 28th', (day) => {
  expect(weekStart(at(day))).toBe(at(28, 0));
});

test('a Sunday belongs to the week that started before', () => {
  expect(weekStart(at(27))).toBe(at(21, 0));
});
