import { parseEntry, pressKey, REPS, WEIGHT, type NumberFormat, type NumberKey } from './number-entry';

function type(keys: NumberKey[], format: NumberFormat, start = ''): string {
  return keys.reduce((text, key) => pressKey(text, key, format), start);
}

describe('R-06: typing a number', () => {
  test('a weight takes one comma and two decimals', () => {
    expect(type(['7', ',', '5'], WEIGHT)).toBe('7,5');
    expect(type([','], WEIGHT, '7,5')).toBe('7,5');
    expect(type(['1', ',', '2', '5', '9'], WEIGHT)).toBe('1,25');
  });

  test('a comma first means zero', () => {
    expect(type([',', '5'], WEIGHT)).toBe('0,5');
  });

  test('zeros in front are not kept', () => {
    expect(type(['0', '0', '8'], WEIGHT)).toBe('8');
  });

  test('repetitions take no comma and three digits', () => {
    expect(type(['1', ',', '2'], REPS)).toBe('12');
    expect(type(['1', '2', '3', '4'], REPS)).toBe('123');
  });

  test('delete removes the last key and stops at empty', () => {
    expect(type(['delete'], WEIGHT, '7,5')).toBe('7,');
    expect(type(['delete'], WEIGHT)).toBe('');
  });
});

test('parseEntry reads unfinished text', () => {
  expect(parseEntry('7,5')).toBe(7.5);
  expect(parseEntry('7,')).toBe(7);
  expect(parseEntry('')).toBeNull();
});
