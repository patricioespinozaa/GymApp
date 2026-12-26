import { openDatabaseSync } from 'expo-sqlite';

import type { Database } from './database';
import { migrate } from './migrations';

/** Opens the database of the app with its latest shape. Throws if it cannot. */
export function openDatabase(): Database {
  const db = openDatabaseSync('gymapp.db');
  migrate(db);
  return db;
}
