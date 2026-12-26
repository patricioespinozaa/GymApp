import type { Database } from '../database';

/**
 * `setting` has what belongs to this phone and not to the workouts, so it is not in the exported
 * file. Without the index, each set that is deleted reads every workout.
 */
export function settings(db: Database): void {
  db.execSync(`
    CREATE TABLE setting (name TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE INDEX workout_by_rest ON workout (rest_set_id);
  `);
}
