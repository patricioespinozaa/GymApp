import { listExercises } from '@/features/exercises';
import type { Database } from '@/shared/platform/database';
import { testDatabase } from '@/shared/testing/test-database';

import {
  addExercises,
  copyRoutine,
  createRoutine,
  deleteRoutine,
  getRoutine,
  listRoutines,
  moveExercise,
  removeExercise,
  renameRoutine,
  saveGoal,
} from './routine-store';

let db: Database;
let torso: number;

const names = (id = torso) => getRoutine(db, id)?.exercises.map(({ exercise }) => exercise.name);
const entry = (index: number) => getRoutine(db, torso)!.exercises[index];
const pick = (...wanted: string[]) =>
  wanted.map((name) => listExercises(db).find((exercise) => exercise.name === name)!);

beforeEach(() => {
  db = testDatabase();
  torso = createRoutine(db, ' Torso ');
  addExercises(db, torso, pick('Pullover', 'Aperturas', 'Plancha'));
});

test('R-14: there can be many routines', () => {
  for (let i = 0; i < 50; i += 1) createRoutine(db, `Rutina ${i}`);
  expect(listRoutines(db)).toHaveLength(51);
  expect(listRoutines(db)[0]).toEqual({ id: torso, name: 'Torso', exerciseCount: 3, setCount: 9 });
});

test('R-14: a routine is renamed', () => {
  renameRoutine(db, torso, 'Torso A');
  expect(getRoutine(db, torso)?.name).toBe('Torso A');
});

test('R-14: changing a copy leaves the first one as it was', () => {
  const copy = copyRoutine(db, torso, 'Torso (copia)');
  expect(names(copy)).toEqual(names());
  removeExercise(db, getRoutine(db, copy)!.exercises[0].id);
  expect(names(copy)).toEqual(['Aperturas', 'Plancha']);
  expect(names()).toEqual(['Pullover', 'Aperturas', 'Plancha']);
});

test('R-14: deleting a routine leaves its exercises in the library', () => {
  const before = listExercises(db).length;
  deleteRoutine(db, torso);
  expect(getRoutine(db, torso)).toBeNull();
  expect(db.getAllSync('SELECT * FROM routine_exercise')).toEqual([]);
  expect(listExercises(db)).toHaveLength(before);
});

test('R-15: the exercises go to the end in the order given, with a first goal', () => {
  addExercises(db, torso, pick('Remo con barra', 'Pullover'));
  expect(names()).toEqual(['Pullover', 'Aperturas', 'Plancha', 'Remo con barra', 'Pullover']);
  expect(entry(0).goal).toMatchObject({ sets: 3, min: 8, max: 12, weightKg: null });
  expect(entry(2).goal).toMatchObject({ min: 30, max: 45 });
});

test('R-16: an exercise moves up and down, and stops at the ends', () => {
  moveExercise(db, entry(1).id, 'up');
  expect(names()).toEqual(['Aperturas', 'Pullover', 'Plancha']);
  moveExercise(db, entry(0).id, 'up');
  expect(names()).toEqual(['Aperturas', 'Pullover', 'Plancha']);
  moveExercise(db, entry(1).id, 'down');
  expect(names()).toEqual(['Aperturas', 'Plancha', 'Pullover']);
});

test('R-16: moving works after removing one', () => {
  removeExercise(db, entry(1).id);
  moveExercise(db, entry(1).id, 'up');
  expect(names()).toEqual(['Plancha', 'Pullover']);
});

test('R-17: a goal is saved for its exercise only', () => {
  const goal = { sets: 4, min: 10, max: 15, weightKg: 5.5, restSeconds: 120 };
  saveGoal(db, entry(0).id, goal);
  expect(entry(0).goal).toEqual(goal);
  expect(entry(1).goal.sets).toBe(3);
});
