import type { Exercise } from '@/features/exercises';
import type { Database } from '@/shared/platform/database';
import { getSetting } from '@/shared/platform/settings';
import { write } from '@/shared/platform/stored';

import { firstGoal, type Goal, type Routine } from '../domain/routine';

export interface RoutineSummary {
  id: number;
  name: string;
  exerciseCount: number;
  setCount: number;
}

/** Every routine, in the order in which they were created. */
export function listRoutines(db: Database): RoutineSummary[] {
  return db.getAllSync<RoutineSummary>(
    `SELECT routine.id, name, count(entry.id) AS exerciseCount,
      coalesce(sum(entry.sets), 0) AS setCount
    FROM routine LEFT JOIN routine_exercise AS entry ON routine_id = routine.id
    GROUP BY routine.id ORDER BY routine.id`,
  );
}

interface ExerciseRow extends Goal, Pick<Exercise, 'name' | 'muscle' | 'measure' | 'load'> {
  id: number;
  exerciseId: number;
  perSide: number;
}

/** `null` if it does not exist. */
export function getRoutine(db: Database, id: number): Routine | null {
  const routine = db.getFirstSync<{ name: string }>('SELECT name FROM routine WHERE id = ?', id);
  if (!routine) return null;
  const rows = db.getAllSync<ExerciseRow>(
    `SELECT entry.id, sets, goal_min AS min, goal_max AS max, weight_kg AS weightKg,
      rest_seconds AS restSeconds, exercise.id AS exerciseId, name, muscle, measure,
      load, per_side AS perSide
    FROM routine_exercise AS entry JOIN exercise ON exercise.id = exercise_id
    WHERE routine_id = ? ORDER BY position`,
    id,
  );
  const exercises = rows.map((row) => ({
    id: row.id,
    exercise: {
      id: row.exerciseId,
      name: row.name,
      muscle: row.muscle,
      measure: row.measure,
      perSide: row.perSide === 1,
      load: row.load,
    },
    goal: {
      sets: row.sets,
      min: row.min,
      max: row.max,
      weightKg: row.weightKg,
      restSeconds: row.restSeconds,
    },
  }));
  return { id, name: routine.name, exercises };
}

/** Returns the id of the new routine. */
export function createRoutine(db: Database, name: string): number {
  const sql = 'INSERT INTO routine (name) VALUES (?)';
  return write(db, () => db.runSync(sql, name.trim()).lastInsertRowId);
}

export function renameRoutine(db: Database, id: number, name: string): void {
  write(db, () => db.runSync('UPDATE routine SET name = ? WHERE id = ?', name.trim(), id));
}

/** Copies the exercises and goals into a new routine called `name`. Returns its id. */
export function copyRoutine(db: Database, id: number, name: string): number {
  return write(db, () => {
    const copy = db.runSync('INSERT INTO routine (name) VALUES (?)', name).lastInsertRowId;
    db.runSync(
      `INSERT INTO routine_exercise
        (routine_id, exercise_id, position, sets, goal_min, goal_max, weight_kg, rest_seconds)
      SELECT ?, exercise_id, position, sets, goal_min, goal_max, weight_kg, rest_seconds
      FROM routine_exercise WHERE routine_id = ?`,
      copy,
      id,
    );
    return copy;
  });
}

export function deleteRoutine(db: Database, id: number): void {
  write(db, () => db.runSync('DELETE FROM routine WHERE id = ?', id));
}

/** Adds the exercises at the end, in the order given, each with a first goal. */
export function addExercises(db: Database, routineId: number, exercises: Exercise[]): void {
  const restSeconds = getSetting(db, 'restSeconds');
  write(db, () => {
    for (const { id, measure } of exercises) {
      const goal = firstGoal(measure, restSeconds);
      db.runSync(
        `INSERT INTO routine_exercise
          (routine_id, exercise_id, position, sets, goal_min, goal_max, weight_kg, rest_seconds)
        SELECT ?, ?, coalesce(max(position), 0) + 1, ?, ?, ?, ?, ?
        FROM routine_exercise WHERE routine_id = ?`,
        ...[routineId, id, goal.sets, goal.min, goal.max, goal.weightKg, goal.restSeconds],
        routineId,
      );
    }
  });
}

/** `entryId` is the id of the exercise inside the routine. */
export function saveGoal(db: Database, entryId: number, goal: Goal): void {
  write(db, () =>
    db.runSync(
      `UPDATE routine_exercise
      SET sets = ?, goal_min = ?, goal_max = ?, weight_kg = ?, rest_seconds = ? WHERE id = ?`,
      ...[goal.sets, goal.min, goal.max, goal.weightKg, goal.restSeconds],
      entryId,
    ),
  );
}

/** Changes the place of an exercise with the one before or after it, if there is one. */
export function moveExercise(db: Database, entryId: number, direction: 'up' | 'down'): void {
  type Place = { id: number; position: number };
  const [side, order] = direction === 'up' ? ['<', 'DESC'] : ['>', 'ASC'];
  write(db, () => {
    const entry = db.getFirstSync<Place & { routine_id: number }>(
      'SELECT id, routine_id, position FROM routine_exercise WHERE id = ?',
      entryId,
    );
    if (!entry) return;
    const other = db.getFirstSync<Place>(
      `SELECT id, position FROM routine_exercise
      WHERE routine_id = ? AND position ${side} ? ORDER BY position ${order} LIMIT 1`,
      entry.routine_id,
      entry.position,
    );
    if (!other) return;
    const place = 'UPDATE routine_exercise SET position = ? WHERE id = ?';
    db.runSync(place, other.position, entry.id);
    db.runSync(place, entry.position, other.id);
  });
}

export function removeExercise(db: Database, entryId: number): void {
  write(db, () => db.runSync('DELETE FROM routine_exercise WHERE id = ?', entryId));
}
