import type { Database } from '../database';

/** What belongs to this phone and not to the workouts. It is not in the exported file. */
export function settings(db: Database): void {
  db.execSync('CREATE TABLE setting (name TEXT PRIMARY KEY, value TEXT NOT NULL)');
}
