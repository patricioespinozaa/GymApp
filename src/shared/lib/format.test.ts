import { formatClock, formatMinutes, formatNumber, formatThousands } from './format';

test('formatNumber uses a comma and drops zeros that say nothing', () => {
  expect(formatNumber(5.5)).toBe('5,5');
  expect(formatNumber(1.25)).toBe('1,25');
  expect(formatNumber(12)).toBe('12');
  expect(formatNumber(0.1 + 0.2)).toBe('0,3');
});

test('formatClock shows minutes and seconds, never below zero', () => {
  expect(formatClock(84)).toBe('1:24');
  expect(formatClock(5)).toBe('0:05');
  expect(formatClock(-3)).toBe('0:00');
  expect(formatClock(5050)).toBe('1:24:10');
});

test('formatMinutes shows hours only when there are some', () => {
  expect(formatMinutes(45)).toBe('45 min');
  expect(formatMinutes(60)).toBe('1 h');
  expect(formatMinutes(86)).toBe('1 h 26');
});

test('formatThousands puts a point every three digits', () => {
  expect(formatThousands(936)).toBe('936');
  expect(formatThousands(1936.4)).toBe('1.936');
  expect(formatThousands(1234567)).toBe('1.234.567');
});
