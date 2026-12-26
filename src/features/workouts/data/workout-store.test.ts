import { listExercises } from '@/features/exercises';
import { addExercises, createRoutine, getRoutine, saveGoal } from '@/features/routines';
import type { Database } from '@/shared/platform/database';
import { testDatabase } from '@/shared/testing/test-database';

import { firstStart, recentWorkouts, sessionsOf, workoutsBetween } from './history-store';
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
  recordSet,
  removeFromWorkout,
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

test('R-20: a set that was left out does not move the others', () => {
  recordSet(db, sets()[1].id, { weightKg: 8, amount: 10 });
  finishWorkout(db, workout);
  jest.setSystemTime(START + 48 * 60 * MINUTE);
  expect(sets(start()).map(({ previous }) => previous)).toEqual([
    null,
    { weightKg: 8, amount: 10 },
    null,
  ]);
});

test('R-20: a removed set is not a set that was left out', () => {
  removeSet(db, sets()[0].id);
  recordSet(db, sets()[0].id, { weightKg: 8, amount: 10 });
  finishWorkout(db, workout);
  jest.setSystemTime(START + 48 * 60 * MINUTE);
  expect(sets(start())[0].previous).toEqual({ weightKg: 8, amount: 10 });
});

test('R-20: an exercise that appears twice remembers each time apart', () => {
  addExercises(db, torso, [pick('Pullover')]);
  deleteWorkout(db, workout);
  workout = start();
  const [heavy, , light] = read().exercises;
  recordSet(db, heavy.sets[0].id, { weightKg: 20, amount: 6 });
  recordSet(db, light.sets[0].id, { weightKg: 10, amount: 15 });
  finishWorkout(db, workout);
  jest.setSystemTime(START + 48 * 60 * MINUTE);
  const [first, , last] = read(start()).exercises;
  expect(first.sets[0]).toMatchObject({ weightKg: 20, amount: 6 });
  expect(last.sets[0]).toMatchObject({ weightKg: 10, amount: 15 });
});

test('R-23: only the set that started the rest stops it', () => {
  const [one, two] = sets();
  recordSet(db, one.id, one);
  recordSet(db, two.id, two);
  unmarkSet(db, one.id);
  expect(read().rest).not.toBeNull();
  removeSet(db, two.id);
  expect(read().rest).toBeNull();
  recordSet(db, one.id, one);
  removeFromWorkout(db, read().exercises[0].id);
  expect(read().rest).toBeNull();
});

test('R-23: a set without rest ends the one that was running', () => {
  const second = getRoutine(db, torso)!.exercises[1];
  saveGoal(db, second.id, { ...second.goal, restSeconds: 0 });
  deleteWorkout(db, workout);
  workout = start();
  recordSet(db, sets()[0].id, sets()[0]);
  expect(read().rest).not.toBeNull();
  const other = read().exercises[1].sets[0];
  recordSet(db, other.id, other);
  expect(read().rest).toBeNull();
});

test('R-25: changing an exercise does not change the workouts that have it', () => {
  recordSet(db, sets()[0].id, sets()[0]);
  finishWorkout(db, workout);
  const { perSide } = pick('Pullover');
  db.runSync('UPDATE exercise SET per_side = 1 - per_side');
  expect(read().exercises[0].exercise.perSide).toBe(perSide);
});

test('R-21, R-23: marking a set saves its time and starts the rest', () => {
  recordSet(db, sets()[0].id, sets()[0]);
  expect(sets()[0].doneAt).toBe(START);
  expect(read().rest).toEqual({ endsAt: START + 90_000, seconds: 90 });
  adjustRest(db, workout, -15);
  expect(read().rest).toEqual({ endsAt: START + 75_000, seconds: 75 });
  unmarkSet(db, sets()[0].id);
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

test('R-35: a weight typed in pounds is not better than the same one in kilograms', () => {
  recordSet(db, sets()[0].id, { weightKg: 5.502, amount: 10 });
  recordSet(db, sets()[1].id, { weightKg: 5.5, amount: 12 });
  finishWorkout(db, workout);
  const best = { weightKg: 5.5, amount: 12 };
  expect(bestBefore(db, pick('Pullover').id, START + 1)).toEqual(best);
});

test('R-28, R-30: a finished workout is in its month and in the sessions of its exercises', () => {
  addToWorkout(db, workout, [pick('Pullover')]);
  const { id } = pick('Pullover');
  recordSet(db, sets()[0].id, { weightKg: 8, amount: 10 });
  const again = read().exercises[2].sets[0];
  recordSet(db, again.id, { weightKg: 6, amount: 15 });
  expect(sessionsOf(db, id)).toEqual([]);
  expect(firstStart(db)).toBeNull();

  finishWorkout(db, workout);
  expect(workoutsBetween(db, START, START + 1)).toMatchObject([{ id: workout, setCount: 2 }]);
  expect(workoutsBetween(db, START - 1, START)).toEqual([]);
  expect(firstStart(db)).toBe(START);
  expect(sessionsOf(db, id)).toEqual([
    {
      workoutId: workout,
      startedAt: START,
      sets: [
        { weightKg: 8, amount: 10 },
        { weightKg: 6, amount: 15 },
      ],
    },
  ]);
  deleteWorkout(db, workout);
  expect(sessionsOf(db, id)).toEqual([]);
});
