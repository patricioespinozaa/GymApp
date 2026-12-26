import type { Exercise } from '@/features/exercises';
import { firstGoal, getRoutine, type Goal } from '@/features/routines';
import type { Database } from '@/shared/platform/database';
import { write } from '@/shared/platform/stored';

import { endOf, type Effort, type Workout } from '../domain/workout';

/** `null` if no workout is in progress. */
export function activeWorkoutId(db: Database): number | null {
  const sql = 'SELECT id FROM workout WHERE finished_at IS NULL';
  return db.getFirstSync<{ id: number }>(sql)?.id ?? null;
}

/**
 * Marked sets of an exercise in its last finished workout before a time, by position. The ones
 * that were left out have none. `turn` tells apart an exercise that appears more than once.
 */
function lastTime(
  db: Database,
  exerciseId: number,
  turn: number,
  before: number,
): Map<number, Effort> {
  const rows = db.getAllSync<Effort & { position: number }>(
    `SELECT position, weight_kg AS weightKg, amount FROM workout_set
    WHERE workout_exercise_id = (
      SELECT entry.id FROM workout_exercise AS entry JOIN workout ON workout.id = workout_id
      WHERE exercise_id = ? AND turn = ? AND finished_at IS NOT NULL AND started_at < ?
      ORDER BY started_at DESC LIMIT 1
    )`,
    ...[exerciseId, turn, before],
  );
  return new Map(rows.map(({ position, ...effort }) => [position, effort]));
}

function insertSet(db: Database, entryId: number, position: number, effort: Effort): void {
  db.runSync(
    'INSERT INTO workout_set (workout_exercise_id, position, weight_kg, amount) VALUES (?, ?, ?, ?)',
    entryId,
    position,
    effort.weightKg,
    effort.amount,
  );
}

/** Adds an exercise at the end, with its sets filled in from the last time or the goal. */
function insertExercise(
  db: Database,
  workoutId: number,
  { id, measure, perSide }: Exercise,
  goal: Goal = firstGoal(measure),
): void {
  const { position, turn } = db.getFirstSync<{ position: number; turn: number }>(
    `SELECT coalesce(max(position), 0) + 1 AS position,
      coalesce(max(turn) FILTER (WHERE exercise_id = ?), 0) + 1 AS turn
    FROM workout_exercise WHERE workout_id = ?`,
    id,
    workoutId,
  )!;
  const entryId = db.runSync(
    `INSERT INTO workout_exercise
      (workout_id, exercise_id, position, turn, per_side, goal_min, goal_max, rest_seconds)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    ...[workoutId, id, position, turn, perSide ? 1 : 0, goal.min, goal.max, goal.restSeconds],
  ).lastInsertRowId;
  const previous = lastTime(db, id, turn, Date.now());
  for (let set = 1; set <= goal.sets; set += 1) {
    const effort = previous.get(set) ?? { weightKg: goal.weightKg, amount: goal.min };
    insertSet(db, entryId, set, effort);
  }
}

/** Starts a workout, or returns the one in progress. `routineId` is `null` to start empty. */
export function startWorkout(db: Database, routineId: number | null, name: string): number {
  const active = activeWorkoutId(db);
  if (active !== null) return active;
  const routine = routineId === null ? null : getRoutine(db, routineId);
  return write(db, () => {
    const { lastInsertRowId: id } = db.runSync(
      'INSERT INTO workout (routine_id, name, started_at) VALUES (?, ?, ?)',
      routine?.id ?? null,
      routine?.name ?? name,
      Date.now(),
    );
    routine?.exercises.forEach(({ exercise, goal }) => insertExercise(db, id, exercise, goal));
    return id;
  });
}

interface WorkoutRow {
  name: string;
  startedAt: number;
  finishedAt: number | null;
  restEndsAt: number | null;
  restSeconds: number | null;
}

interface EntryRow extends Pick<Exercise, 'name' | 'muscle' | 'measure'> {
  id: number;
  exerciseId: number;
  turn: number;
  perSide: number;
  goalMin: number;
  goalMax: number;
  restSeconds: number;
}

type SetRow = Effort & { id: number; entryId: number; position: number; doneAt: number | null };

/** `null` if it does not exist. */
export function getWorkout(db: Database, id: number): Workout | null {
  const workout = db.getFirstSync<WorkoutRow>(
    `SELECT name, started_at AS startedAt, finished_at AS finishedAt,
      CASE WHEN rest_set_id IS NOT NULL THEN rest_ends_at END AS restEndsAt,
      rest_seconds AS restSeconds
    FROM workout WHERE id = ?`,
    id,
  );
  if (!workout) return null;
  const entries = db.getAllSync<EntryRow>(
    `SELECT entry.id, goal_min AS goalMin, goal_max AS goalMax, rest_seconds AS restSeconds,
      exercise.id AS exerciseId, name, muscle, measure, turn, entry.per_side AS perSide
    FROM workout_exercise AS entry JOIN exercise ON exercise.id = exercise_id
    WHERE workout_id = ? ORDER BY position`,
    id,
  );
  const sets = db.getAllSync<SetRow>(
    `SELECT id, workout_exercise_id AS entryId, position, weight_kg AS weightKg, amount,
      done_at AS doneAt
    FROM workout_set
    WHERE workout_exercise_id IN (SELECT id FROM workout_exercise WHERE workout_id = ?)
    ORDER BY position`,
    id,
  );
  const { name, startedAt, finishedAt, restEndsAt, restSeconds } = workout;
  return {
    id,
    name,
    startedAt,
    finishedAt,
    rest: restEndsAt === null ? null : { endsAt: restEndsAt, seconds: restSeconds ?? 0 },
    exercises: entries.map((entry) => {
      const previous = lastTime(db, entry.exerciseId, entry.turn, startedAt);
      return {
        id: entry.id,
        exercise: {
          id: entry.exerciseId,
          name: entry.name,
          muscle: entry.muscle,
          measure: entry.measure,
          perSide: entry.perSide === 1,
        },
        goalMin: entry.goalMin,
        goalMax: entry.goalMax,
        restSeconds: entry.restSeconds,
        sets: sets
          .filter((set) => set.entryId === entry.id)
          .map(({ entryId, position, ...set }) => ({
            ...set,
            previous: previous.get(position) ?? null,
          })),
      };
    }),
  };
}

/** Adds exercises at the end of a workout, in the order given. */
export function addToWorkout(db: Database, workoutId: number, exercises: Exercise[]): void {
  write(db, () => exercises.forEach((exercise) => insertExercise(db, workoutId, exercise)));
}

/** Takes an exercise and its sets out of a workout. */
export function removeFromWorkout(db: Database, entryId: number): void {
  write(db, () => db.runSync('DELETE FROM workout_exercise WHERE id = ?', entryId));
}

/** Adds a set to do, like the last one. */
export function addSet(db: Database, entryId: number): void {
  write(db, () =>
    db.runSync(
      `INSERT INTO workout_set (workout_exercise_id, position, weight_kg, amount)
      SELECT workout_exercise_id, position + 1, weight_kg, amount FROM workout_set
      WHERE workout_exercise_id = ? ORDER BY position DESC LIMIT 1`,
      entryId,
    ),
  );
}

/** Removes a set, and its exercise if it was the only one. */
export function removeSet(db: Database, setId: number): void {
  write(db, () => {
    // The ones that follow move up, so that a gap is always a set that was not marked.
    db.runSync(
      `UPDATE workout_set SET position = position - 1 WHERE EXISTS (
        SELECT 1 FROM workout_set AS gone WHERE gone.id = ?
        AND gone.workout_exercise_id = workout_set.workout_exercise_id
        AND gone.position < workout_set.position
      )`,
      setId,
    );
    db.runSync('DELETE FROM workout_set WHERE id = ?', setId);
    db.runSync(
      'DELETE FROM workout_exercise WHERE id NOT IN (SELECT workout_exercise_id FROM workout_set)',
    );
  });
}

/**
 * Saves what was done in a set and marks it. The first time, it starts the rest, if the exercise
 * has one, and gives the weight to the sets to do that follow and had the same one.
 */
export function recordSet(db: Database, setId: number, { weightKg, amount }: Effort): void {
  write(db, () => {
    const set = db.getFirstSync<{
      entryId: number;
      workoutId: number;
      position: number;
      weightKg: number | null;
      doneAt: number | null;
      restSeconds: number;
    }>(
      `SELECT entry.id AS entryId, workout_id AS workoutId, workout_set.position,
        weight_kg AS weightKg, done_at AS doneAt, rest_seconds AS restSeconds
      FROM workout_set JOIN workout_exercise AS entry ON entry.id = workout_exercise_id
      WHERE workout_set.id = ?`,
      setId,
    );
    if (!set) throw new Error(`Set ${setId} does not exist`);
    const now = Date.now();
    db.runSync(
      'UPDATE workout_set SET weight_kg = ?, amount = ?, done_at = coalesce(done_at, ?) WHERE id = ?',
      ...[weightKg, amount, now, setId],
    );
    db.runSync(
      `UPDATE workout_set SET weight_kg = ?
      WHERE workout_exercise_id = ? AND position > ? AND done_at IS NULL AND weight_kg IS ?`,
      ...[weightKg, set.entryId, set.position, set.weightKg],
    );
    if (set.doneAt === null) {
      db.runSync(
        'UPDATE workout SET rest_set_id = ?, rest_ends_at = ?, rest_seconds = ? WHERE id = ?',
        set.restSeconds > 0 ? setId : null,
        ...[now + set.restSeconds * 1000, set.restSeconds, set.workoutId],
      );
    }
  });
}

/** Leaves a set to do again, with its values. The rest that it started stops. */
export function unmarkSet(db: Database, setId: number): void {
  write(db, () => {
    db.runSync('UPDATE workout_set SET done_at = NULL WHERE id = ?', setId);
    db.runSync('UPDATE workout SET rest_set_id = NULL WHERE rest_set_id = ?', setId);
  });
}

/** Makes the rest longer, or shorter with negative seconds. */
export function adjustRest(db: Database, workoutId: number, seconds: number): void {
  write(db, () =>
    db.runSync(
      `UPDATE workout SET rest_ends_at = rest_ends_at + ?, rest_seconds = max(rest_seconds + ?, 0)
      WHERE id = ?`,
      ...[seconds * 1000, seconds, workoutId],
    ),
  );
}

export function stopRest(db: Database, workoutId: number): void {
  write(db, () => db.runSync('UPDATE workout SET rest_set_id = NULL WHERE id = ?', workoutId));
}

/** Ends a workout and leaves out what is not marked. Throws if nothing is. */
export function finishWorkout(db: Database, id: number): void {
  write(db, () => {
    const last = db.getFirstSync<{ doneAt: number | null }>(
      `SELECT max(done_at) AS doneAt FROM workout_set
      JOIN workout_exercise AS entry ON entry.id = workout_exercise_id WHERE workout_id = ?`,
      id,
    )?.doneAt;
    if (!last) throw new Error('A workout without marked sets is not saved');
    db.runSync(
      `DELETE FROM workout_set WHERE done_at IS NULL
      AND workout_exercise_id IN (SELECT id FROM workout_exercise WHERE workout_id = ?)`,
      id,
    );
    db.runSync(
      `DELETE FROM workout_exercise WHERE workout_id = ?
      AND id NOT IN (SELECT workout_exercise_id FROM workout_set)`,
      id,
    );
    db.runSync(
      'UPDATE workout SET finished_at = ?, rest_set_id = NULL WHERE id = ?',
      endOf(last, Date.now()),
      id,
    );
  });
}

/** Deletes a workout with its sets. */
export function deleteWorkout(db: Database, id: number): void {
  write(db, () => db.runSync('DELETE FROM workout WHERE id = ?', id));
}

/** Best set of an exercise in the finished workouts before a time. `null` if it is new. */
export function bestBefore(db: Database, exerciseId: number, time: number): Effort | null {
  return db.getFirstSync<Effort>(
    `SELECT weight_kg AS weightKg, amount FROM workout_set
    JOIN workout_exercise AS entry ON entry.id = workout_exercise_id
    JOIN workout ON workout.id = workout_id
    WHERE exercise_id = ? AND finished_at IS NOT NULL AND started_at < ?
    ORDER BY coalesce(weight_kg, 0) DESC, amount DESC LIMIT 1`,
    exerciseId,
    time,
  );
}

export interface WorkoutSummary {
  id: number;
  name: string;
  startedAt: number;
  finishedAt: number;
  setCount: number;
}

/** The last finished workouts, newest first. */
export function recentWorkouts(db: Database, limit: number): WorkoutSummary[] {
  return db.getAllSync<WorkoutSummary>(
    `SELECT id, name, started_at AS startedAt, finished_at AS finishedAt,
      (SELECT count(*) FROM workout_set JOIN workout_exercise AS entry
        ON entry.id = workout_exercise_id WHERE workout_id = workout.id) AS setCount
    FROM workout WHERE finished_at IS NOT NULL ORDER BY started_at DESC LIMIT ?`,
    limit,
  );
}

/** Start times of the finished workouts since a time. */
export function startsSince(db: Database, time: number): number[] {
  const sql = 'SELECT started_at FROM workout WHERE finished_at IS NOT NULL AND started_at >= ?';
  return db.getAllSync<{ started_at: number }>(sql, time).map((row) => row.started_at);
}

/** Routine of the last finished workout that had one and still has it. */
export function lastRoutineId(db: Database): number | null {
  const sql = `SELECT routine_id FROM workout
    WHERE finished_at IS NOT NULL AND routine_id IS NOT NULL ORDER BY started_at DESC LIMIT 1`;
  return db.getFirstSync<{ routine_id: number }>(sql)?.routine_id ?? null;
}
