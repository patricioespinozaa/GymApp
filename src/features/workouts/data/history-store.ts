import type { Database } from '@/shared/platform/database';

import type { Session } from '../domain/progress';
import type { Effort } from '../domain/workout';

export interface WorkoutSummary {
  id: number;
  name: string;
  startedAt: number;
  finishedAt: number;
  setCount: number;
}

const SUMMARY = `SELECT id, name, started_at AS startedAt, finished_at AS finishedAt,
    (SELECT count(*) FROM workout_set JOIN workout_exercise AS entry
      ON entry.id = workout_exercise_id WHERE workout_id = workout.id) AS setCount
  FROM workout WHERE finished_at IS NOT NULL`;

/** The last finished workouts, newest first. */
export function recentWorkouts(db: Database, limit: number): WorkoutSummary[] {
  return db.getAllSync<WorkoutSummary>(`${SUMMARY} ORDER BY started_at DESC LIMIT ?`, limit);
}

/** Finished workouts that started from one time up to another, newest first. */
export function workoutsBetween(db: Database, from: number, to: number): WorkoutSummary[] {
  return db.getAllSync<WorkoutSummary>(
    `${SUMMARY} AND started_at >= ? AND started_at < ? ORDER BY started_at DESC`,
    from,
    to,
  );
}

/** Start of the first finished workout. `null` if there are none. */
export function firstStart(db: Database): number | null {
  const sql = 'SELECT min(started_at) AS time FROM workout WHERE finished_at IS NOT NULL';
  return db.getFirstSync<{ time: number | null }>(sql)?.time ?? null;
}

/** Finished workouts with an exercise, newest first. */
export function sessionsOf(db: Database, exerciseId: number): Session[] {
  const rows = db.getAllSync<Effort & { workoutId: number; startedAt: number }>(
    `SELECT workout.id AS workoutId, started_at AS startedAt, weight_kg AS weightKg, amount
    FROM workout_set JOIN workout_exercise AS entry ON entry.id = workout_exercise_id
    JOIN workout ON workout.id = workout_id
    WHERE exercise_id = ? AND finished_at IS NOT NULL
    ORDER BY started_at DESC, workout.id, entry.position, workout_set.position`,
    exerciseId,
  );
  const sessions = new Map<number, Session>();
  for (const { workoutId, startedAt, ...set } of rows) {
    const session = sessions.get(workoutId) ?? { workoutId, startedAt, sets: [] };
    session.sets.push(set);
    sessions.set(workoutId, session);
  }
  return [...sessions.values()];
}
