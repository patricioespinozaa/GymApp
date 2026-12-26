import type { Database } from '../database';

/**
 * Times are milliseconds since 1970. A workout without `finished_at` is in progress.
 * `rest_set_id` is the marked set that started the rest: without it, no rest is running. `turn`
 * counts the times that an exercise appears in a workout, from 1.
 */
export function workouts(db: Database): void {
  db.execSync(`
    CREATE TABLE workout (
      id INTEGER PRIMARY KEY,
      routine_id INTEGER REFERENCES routine ON DELETE SET NULL,
      name TEXT NOT NULL,
      started_at INTEGER NOT NULL,
      finished_at INTEGER,
      rest_set_id INTEGER REFERENCES workout_set ON DELETE SET NULL,
      rest_ends_at INTEGER,
      rest_seconds INTEGER
    );
    CREATE TABLE workout_exercise (
      id INTEGER PRIMARY KEY,
      workout_id INTEGER NOT NULL REFERENCES workout ON DELETE CASCADE,
      exercise_id INTEGER NOT NULL REFERENCES exercise ON DELETE RESTRICT,
      position INTEGER NOT NULL,
      turn INTEGER NOT NULL,
      per_side INTEGER NOT NULL,
      goal_min INTEGER NOT NULL,
      goal_max INTEGER NOT NULL,
      rest_seconds INTEGER NOT NULL
    );
    CREATE TABLE workout_set (
      id INTEGER PRIMARY KEY,
      workout_exercise_id INTEGER NOT NULL REFERENCES workout_exercise ON DELETE CASCADE,
      position INTEGER NOT NULL,
      weight_kg REAL,
      amount INTEGER NOT NULL,
      done_at INTEGER
    );
    CREATE INDEX workout_by_start ON workout (started_at);
    CREATE UNIQUE INDEX one_workout_in_progress ON workout (finished_at IS NULL)
      WHERE finished_at IS NULL;
    CREATE INDEX workout_exercise_by_workout ON workout_exercise (workout_id, position);
    CREATE INDEX workout_exercise_by_exercise ON workout_exercise (exercise_id);
    CREATE INDEX workout_set_by_exercise ON workout_set (workout_exercise_id, position);
  `);
}
