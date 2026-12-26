import {
  dayName,
  longDate,
  monthDays,
  monthName,
  monthStart,
  recentDate,
  shortDate,
  weekStart,
} from './dates';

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

test('months, also from their last day and over the end of the year', () => {
  expect(monthName(monthStart(at(31), -1))).toBe('Noviembre 2026');
  expect(monthName(monthStart(at(31), 1))).toBe('Enero 2027');
  expect(monthDays(at(31))).toHaveLength(31);
  expect(monthDays(new Date(2028, 1, 10).getTime())).toHaveLength(29);
});

test('short dates', () => {
  expect(dayName(at(31))).toBe('Jueves 31');
  expect(shortDate(at(31), at(31))).toBe('31 dic');
  expect(shortDate(at(31), new Date(2027, 0, 2).getTime())).toBe('31 dic 2026');
});
