import { listExercises } from '@/features/exercises';
import { addExercises, createRoutine, getRoutine, saveGoal } from '@/features/routines';
import type { Database } from '@/shared/platform/database';
import { testDatabase } from '@/shared/testing/test-database';

import {
  activeWorkoutId,
  addSet,
  addToWorkout,
  adjustRest,
  bestBefore,
  deleteWorkout,
  finishWorkout,
  getWorkout,
  lastRoutineId,
  recentWorkouts,
  recordSet,
  removeSet,
  startWorkout,
  startsSince,
  unmarkSet,
} from './workout-store';

let db: Database;
let torso: number;
let workout: number;
const START = new Date(2026, 11, 31, 18).getTime();
const MINUTE = 60_000;

const pick = (name: string) => listExercises(db).find((exercise) => exercise.name === name)!;
const read = (id = workout) => getWorkout(db, id)!;
const sets = (id = workout) => read(id).exercises[0].sets;
const start = () => startWorkout(db, torso, 'Libre');

beforeEach(() => {
  jest.useFakeTimers({ now: START });
  db = testDatabase();
  torso = createRoutine(db, 'Torso');
  addExercises(db, torso, [pick('Pullover'), pick('Aperturas')]);
  const goal = { sets: 3, min: 8, max: 12, weightKg: 7.5, restSeconds: 90 };
  saveGoal(db, getRoutine(db, torso)!.exercises[0].id, goal);
  workout = start();
});
afterEach(() => jest.useRealTimers());

test('R-19: a workout has the exercises of its routine, with the sets of the goal', () => {
  expect(read()).toMatchObject({ name: 'Torso', startedAt: START, finishedAt: null, rest: null });
  expect(read().exercises.map(({ exercise }) => exercise.name)).toEqual(['Pullover', 'Aperturas']);
  expect(sets()).toHaveLength(3);
  expect(sets()[0]).toMatchObject({ weightKg: 7.5, amount: 8, doneAt: null, previous: null });
});

test('R-19: there is one workout in progress at most', () => {
  expect(startWorkout(db, null, 'Libre')).toBe(workout);
  expect(activeWorkoutId(db)).toBe(workout);
});

test('R-19: a workout without a routine starts empty and takes exercises', () => {
  deleteWorkout(db, workout);
  const free = startWorkout(db, null, 'Libre');
  expect(read(free)).toMatchObject({ name: 'Libre', exercises: [] });
  addToWorkout(db, free, [pick('Plancha')]);
  expect(sets(free)).toHaveLength(3);
  expect(sets(free)[0].amount).toBe(30);
});

test('R-20: the sets come filled in with the last time', () => {
  recordSet(db, sets()[0].id, { weightKg: 8, amount: 12 });
  recordSet(db, sets()[1].id, { weightKg: 8, amount: 10 });
  finishWorkout(db, workout);
  jest.setSystemTime(START + 48 * 60 * MINUTE);
  const second = sets(start());
  expect(second[1]).toMatchObject({ weightKg: 8, amount: 10, previous: { weightKg: 8, amount: 10 } });
  expect(second[2]).toMatchObject({ weightKg: 7.5, amount: 8, previous: null });
});

test('R-21, R-23: marking a set saves its time and starts the rest', () => {
  recordSet(db, sets()[0].id, sets()[0]);
  expect(sets()[0].doneAt).toBe(START);
  expect(read().rest).toEqual({ endsAt: START + 90_000, seconds: 90 });
  adjustRest(db, workout, -15);
  expect(read().rest).toEqual({ endsAt: START + 75_000, seconds: 75 });
  unmarkSet(db, workout, sets()[0].id);
  expect(sets()[0]).toMatchObject({ doneAt: null, weightKg: 7.5 });
  expect(read().rest).toBeNull();
});

test('R-22: a new weight passes to the sets that follow and had the same', () => {
  recordSet(db, sets()[2].id, { weightKg: 6, amount: 8 });
  recordSet(db, sets()[0].id, { weightKg: 10, amount: 8 });
  expect(sets().map((set) => set.weightKg)).toEqual([10, 10, 6]);
});

test('R-22: correcting a marked set keeps its time and does not start a rest', () => {
  recordSet(db, sets()[0].id, sets()[0]);
  jest.setSystemTime(START + 5 * MINUTE);
  recordSet(db, sets()[0].id, { weightKg: 7.5, amount: 9 });
  expect(sets()[0]).toMatchObject({ amount: 9, doneAt: START });
  expect(read().rest?.endsAt).toBe(START + 90_000);
});

test('R-22: sets are added and removed, and an exercise without sets goes away', () => {
  recordSet(db, sets()[0].id, { weightKg: 9, amount: 10 });
  addSet(db, read().exercises[0].id);
  expect(sets()).toHaveLength(4);
  expect(sets()[3]).toMatchObject({ weightKg: 9, amount: 8, doneAt: null });
  sets().forEach((set) => removeSet(db, set.id));
  expect(read().exercises.map(({ exercise }) => exercise.name)).toEqual(['Aperturas']);
});

test('R-24: finishing leaves out what is not marked', () => {
  recordSet(db, sets()[0].id, sets()[0]);
  jest.setSystemTime(START + 40 * MINUTE);
  finishWorkout(db, workout);
  expect(read()).toMatchObject({ finishedAt: START + 40 * MINUTE, rest: null });
  expect(read().exercises).toHaveLength(1);
  expect(sets()).toHaveLength(1);
  expect(activeWorkoutId(db)).toBeNull();
});

test('R-24: a workout without marked sets is not saved', () => {
  expect(() => finishWorkout(db, workout)).toThrow();
  expect(sets()).toHaveLength(3);
  deleteWorkout(db, workout);
  expect(getWorkout(db, workout)).toBeNull();
});

test('R-25, R-26: what the summary and "Hoy" read', () => {
  recordSet(db, sets()[0].id, { weightKg: 7.5, amount: 12 });
  recordSet(db, sets()[1].id, { weightKg: 8, amount: 9 });
  recordSet(db, sets()[2].id, { weightKg: 8, amount: 10 });
  expect(recentWorkouts(db, 3)).toEqual([]);
  expect(lastRoutineId(db)).toBeNull();
  finishWorkout(db, workout);
  const { id } = pick('Pullover');
  expect(bestBefore(db, id, START)).toBeNull();
  expect(bestBefore(db, id, START + 1)).toEqual({ weightKg: 8, amount: 10 });
  expect(recentWorkouts(db, 3)).toMatchObject([{ id: workout, name: 'Torso', setCount: 3 }]);
  expect(startsSince(db, START)).toEqual([START]);
  expect(startsSince(db, START + 1)).toEqual([]);
  expect(lastRoutineId(db)).toBe(torso);
});
