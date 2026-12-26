import type { Exercise } from '@/features/exercises';

import { nextRoutine, trainedDays } from './today';
import {
  bestByExercise,
  bestOf,
  currentExercise,
  endOf,
  isBetter,
  volumeKg,
  type Effort,
  type WorkoutExercise,
} from './workout';

const effort = (weightKg: number | null, amount: number): Effort => ({ weightKg, amount });

function entry(efforts: Effort[], done: boolean, change: Partial<Exercise> = {}): WorkoutExercise {
  return {
    id: 1,
    exercise: { id: 1, name: 'Remo', muscle: 'back', measure: 'reps', perSide: false, load: 'none', ...change },
    goalMin: 8,
    goalMax: 12,
    restSeconds: 90,
    sets: efforts.map((one, id) => ({ ...one, id, doneAt: done ? 1 : null, previous: null })),
  };
}

describe('R-25: volume', () => {
  const sets = [effort(5.5, 10), effort(5.5, 8)];
  test.each([
    ['marked sets', entry(sets, true), 99],
    ['one side at a time', entry(sets, true, { perSide: true }), 198],
    ['sets to do', entry(sets, false), 0],
    ['seconds', entry(sets, true, { measure: 'seconds' }), 0],
    ['no weight', entry([effort(null, 20)], true), 0],
  ])('%s', (_, one, expected) => expect(volumeKg([one])).toBe(expected));
});

describe('R-25: best set', () => {
  test.each([
    [effort(5.5, 11), effort(5.5, 10), true],
    [effort(6, 5), effort(5.5, 10), true],
    [effort(5.5, 10), effort(5.5, 10), false],
    [effort(5.502, 10), effort(5.5, 10), false],
    [effort(5, 20), effort(5.5, 10), false],
    [effort(null, 12), effort(null, 10), true],
  ])('%j over %j: %s', (a, b, expected) => expect(isBetter(a, b)).toBe(expected));

  test('of an exercise that appears twice, only one', () => {
    const twice = [entry([effort(5, 12)], true), entry([effort(6, 8)], true)];
    expect(bestByExercise(twice)).toMatchObject([{ best: effort(6, 8) }]);
    expect(bestByExercise([entry([effort(5, 12)], false)])).toEqual([]);
  });

  test('of several', () => {
    expect(bestOf([effort(5, 12), effort(5.5, 8), effort(5.5, 9)])).toEqual(effort(5.5, 9));
    expect(bestOf([])).toBeNull();
  });
});

test('the exercise to do now is the first with sets left', () => {
  const [done, left] = [entry([effort(5, 8)], true), entry([effort(5, 8)], false)];
  expect(currentExercise([done, left])).toBe(left);
  expect(currentExercise([done])).toBeNull();
});

test('R-24: a workout left open ends at its last set', () => {
  expect(endOf(0, 50 * 60_000)).toBe(50 * 60_000);
  expect(endOf(1000, 9 * 3_600_000)).toBe(1000);
});

describe('R-26: today', () => {
  const routines = [{ id: 4 }, { id: 7 }, { id: 9 }];
  test.each([
    [4, 7],
    [9, 4],
    [null, 4],
    [99, 4],
  ])('after %s comes %i', (last, next) => expect(nextRoutine(routines, last)?.id).toBe(next));

  test('without routines there is none', () => expect(nextRoutine([], 4)).toBeNull());

  test('days of this week', () => {
    const at = (day: number, hour = 12) => new Date(2026, 11, day, hour).getTime();
    const days = trainedDays([at(27), at(28, 0), at(30, 23)], at(31));
    expect(days).toEqual([true, false, true, false, false, false, false]);
  });
});
