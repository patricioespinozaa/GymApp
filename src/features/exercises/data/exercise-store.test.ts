import { testDatabase } from '@/shared/testing/test-database';

import { MUSCLES, plain, type ExerciseDraft } from '../domain/exercise';
import { deleteExercise, listExercises, routinesWith, saveExercise } from './exercise-store';

const draft: ExerciseDraft = {
  name: ' Remo en anillas ',
  muscle: 'back',
  measure: 'reps',
  perSide: true,
  load: 'one',
};

test('R-10: the library starts with exercises of each muscle, without repeated names', () => {
  const library = listExercises(testDatabase());
  MUSCLES.forEach((muscle) =>
    expect(library.filter((exercise) => exercise.muscle === muscle).length).toBeGreaterThan(3),
  );
  expect(new Set(library.map(({ name }) => plain(name))).size).toBe(library.length);
  expect(library.find(({ name }) => name === 'Plancha lateral')).toMatchObject({
    measure: 'seconds',
    perSide: true,
  });
});

test('R-12: the starting library says what its plates go on', () => {
  const library = listExercises(testDatabase());
  const load = (name: string) => library.find((exercise) => exercise.name === name)?.load;
  expect(load('Press de banca con barra')).toBe('bar');
  expect(load('Press inclinado con mancuernas')).toBe('two');
  expect(load('Press en máquina')).toBe('none');
  expect(library.filter((exercise) => exercise.load !== 'none')).toHaveLength(28);
});

test('the library is sorted by name, whatever the accents', () => {
  const names = listExercises(testDatabase()).map(({ name }) => name);
  expect(names.indexOf('Pájaros')).toBeLessThan(names.indexOf('Patada de glúteo'));
});

test('R-12: an exercise is created and changed', () => {
  const db = testDatabase();
  const id = saveExercise(db, draft);
  const read = () => listExercises(db).find((exercise) => exercise.id === id);
  expect(read()).toEqual({ ...draft, id, name: 'Remo en anillas' });
  saveExercise(db, { ...draft, name: 'Remo', perSide: false }, id);
  expect(read()).toMatchObject({ name: 'Remo', perSide: false });
});

test('R-13: an exercise is deleted unless a routine uses it', () => {
  const db = testDatabase();
  const [used, free] = [saveExercise(db, draft), saveExercise(db, { ...draft, name: 'Otro' })];
  const routine = db.runSync('INSERT INTO routine (name) VALUES (?)', 'Torso').lastInsertRowId;
  const add = `INSERT INTO routine_exercise
    (routine_id, exercise_id, position, sets, goal_min, goal_max, rest_seconds)
    VALUES (?, ?, 1, 3, 8, 12, 90)`;
  db.runSync(add, routine, used);

  expect(routinesWith(db, used)).toEqual(['Torso']);
  expect(() => deleteExercise(db, used)).toThrow();
  deleteExercise(db, free);
  const ids = listExercises(db).map(({ id }) => id);
  expect(ids).toContain(used);
  expect(ids).not.toContain(free);
});
