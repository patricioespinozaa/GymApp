import type { Database } from '../database';
import { exercisesAndRoutines } from './001-exercises-and-routines';
import { workouts } from './002-workouts';
import { settings } from './003-settings';
import { plates } from './004-plates';

export type Migration = (db: Database) => void;

/** In order. A released migration is never edited: a new one goes at the end. */
export const migrations: Migration[] = [exercisesAndRoutines, workouts, settings, plates];

/**
 * Takes a database to its latest shape, all steps or none. Throws if a step fails or if a
 * newer version of the app wrote the database.
 */
export function migrate(db: Database, steps: Migration[] = migrations): void {
  // Both have to be set outside a transaction, and on each connection.
  db.execSync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  const version = db.getFirstSync<{ user_version: number }>('PRAGMA user_version')!.user_version;
  if (version > steps.length) throw new Error(`Database version ${version} is newer than the app`);
  if (version === steps.length) return;
  db.withTransactionSync(() => {
    steps.slice(version).forEach((step) => step(db));
    db.execSync(`PRAGMA user_version = ${steps.length}`);
  });
}
