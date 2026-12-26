import { formatClock, formatNumber } from './format';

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
});
