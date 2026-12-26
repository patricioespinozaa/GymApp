/// <reference types="node" />
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

import type { Database } from '@/shared/platform/database';
import { migrate } from '@/shared/platform/migrations';

/** Empty database in memory, on the SQLite of Node. Only for tests. */
export function emptyDatabase(): Database {
  const db = new DatabaseSync(':memory:');
  const all = (sql: string, ...values: SQLInputValue[]) => db.prepare(sql).all(...values);
  return {
    execSync: (sql: string) => db.exec(sql),
    getAllSync: all,
    getFirstSync: (sql: string, ...values: SQLInputValue[]) => all(sql, ...values)[0] ?? null,
    runSync: (sql: string, ...values: SQLInputValue[]) => {
      const { changes, lastInsertRowid } = db.prepare(sql).run(...values);
      return { changes: Number(changes), lastInsertRowId: Number(lastInsertRowid) };
    },
    withTransactionSync: (task: () => void) => {
      db.exec('BEGIN');
      try {
        task();
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  } as unknown as Database;
}

/** Database with the latest shape and the first exercises. */
export function testDatabase(): Database {
  const db = emptyDatabase();
  migrate(db);
  return db;
}
