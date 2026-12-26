import type { Load } from '@/features/exercises';

import { checkPlate, platesFor, type PlateDraft } from './plates';

const some = (...plates: [weightKg: number, count: number][]): PlateDraft[] =>
  plates.map(([weightKg, count]) => ({ weightKg, count }));
const none = { bar: 0, dumbbell: 0 };
const mine = some([1.25, 4], [1.5, 4], [2, 4], [2.5, 4]);

describe('R-39: plates of each side', () => {
  test.each<[string, number, Load, PlateDraft[], number[]]>([
    ['two dumbbells', 5.5, 'two', mine, [1.5, 1.25]],
    ['one dumbbell can use them all', 11, 'one', mine, [2.5, 1.5, 1.5]],
    ['a bar', 10, 'bar', mine, [2.5, 2.5]],
    ['the heaviest one that fits is not always right', 6, 'bar', some([2, 2], [1.5, 4]), [1.5, 1.5]],
    ['the fewest plates', 5, 'bar', some([1.25, 8], [2.5, 2]), [2.5]],
    ['in any order', 5.5, 'two', [...mine].reverse(), [1.5, 1.25]],
    ['nothing to load', 0, 'bar', mine, []],
  ])('%s', (_, weight, load, owned, plates) => {
    expect(platesFor(weight, load, owned, none)).toEqual({ plates });
  });

  test('the empty bar and the empty dumbbell count', () => {
    const empty = { bar: 20, dumbbell: 2 };
    expect(platesFor(25, 'bar', mine, empty)).toEqual({ plates: [2.5] });
    expect(platesFor(7, 'two', mine, empty)).toEqual({ plates: [2.5] });
    expect(platesFor(20, 'bar', mine, empty)).toEqual({ plates: [] });
    expect(platesFor(15, 'bar', mine, empty)).toEqual({ below: null, above: 20 });
  });

  test('never more plates than there are', () => {
    expect(platesFor(10, 'two', some([5, 2]), none)).toEqual({ below: null, above: null });
    expect(platesFor(10, 'one', some([5, 2]), none)).toEqual({ plates: [5] });
    expect(platesFor(10, 'one', some([5, 1]), none)).toEqual({ below: null, above: null });
  });

  test('the closest weights', () => {
    expect(platesFor(5.6, 'two', mine, none)).toEqual({ below: 5.5, above: 6.5 });
    expect(platesFor(100, 'two', mine, none)).toEqual({ below: 14.5, above: null });
    expect(platesFor(1, 'two', mine, none)).toEqual({ below: null, above: 2.5 });
  });

  test('weights typed in pounds', () => {
    const pound = 0.45359237;
    const owned = some([45 * pound, 4], [2.5 * pound, 2]);
    const empty = { bar: 45 * pound, dumbbell: 0 };
    expect(platesFor(140 * pound, 'bar', owned, empty)).toEqual({
      plates: [45 * pound, 2.5 * pound],
    });
    const small = some([1.5 * pound, 4], [3 * pound, 2]);
    expect(platesFor(6 * pound, 'bar', small, none)).toEqual({ plates: [3 * pound] });
    const ones = platesFor(22 * pound, 'bar', some([pound, 22]), none);
    expect(ones).toEqual({ plates: Array(11).fill(pound) });
    // 5,5 kg as it is shown in pounds.
    expect(platesFor(12.13 * pound, 'two', mine, none)).toEqual({ plates: [1.5, 1.25] });
  });

  test('an exercise without plates', () => {
    expect(platesFor(10, 'none', mine, none)).toBeNull();
  });

  test('many plates do not take long', () => {
    const owned = some(...Array.from({ length: 12 }, (_, i): [number, number] => [1.1 + i * 1.3, 99]));
    const start = performance.now();
    platesFor(400, 'bar', owned, none);
    expect(performance.now() - start).toBeLessThan(500);
  });
});

test.each([
  [null, 4, 'weight'],
  [2, null, 'count'],
  [5.502, 4, 'taken'],
  [2, 4, null],
] as const)('R-38: a plate of %p kg, %p of them: %s', (weight, count, problem) => {
  expect(checkPlate(weight, count, [{ id: 1, weightKg: 5.5, count: 2 }])).toBe(problem);
});
