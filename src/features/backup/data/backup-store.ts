import type { Database } from '@/shared/platform/database';
import { migrate, migrations } from '@/shared/platform/migrations';
import { withScratchDatabase } from '@/shared/platform/open-database';
import { write } from '@/shared/platform/stored';

import type { Backup, Contents, Row, Value } from '../domain/backup';

/** Tables that the file has, in the order in which they were created. */
function tableNames(db: Database): string[] {
  const sql = `SELECT name FROM sqlite_master WHERE type = 'table'
    AND name NOT LIKE 'sqlite_%' AND name <> 'setting' ORDER BY rowid`;
  return db.getAllSync<{ name: string }>(sql).map(({ name }) => name);
}

function readTables(db: Database): Backup['tables'] {
  const entries = tableNames(db).map((name) => [
    name,
    db.getAllSync<Row>(`SELECT * FROM ${name}`).map((row) => ({ ...row })),
  ]);
  return Object.fromEntries(entries);
}

/** SQLite would save a text in a column of numbers without a word. */
function check(value: Value, type: string, column: string): Value {
  if (value !== null && (type === 'TEXT') !== (typeof value === 'string')) {
    throw new Error(`Wrong type of value in ${column}`);
  }
  return value;
}

/** Replaces every row. It has to run inside a transaction. */
function replaceTables(db: Database, tables: Backup['tables']): void {
  // A row can point to another one that comes later. All are checked at the end.
  db.execSync('PRAGMA defer_foreign_keys = ON');
  const names = tableNames(db);
  // From the last table, because the later ones point to the earlier ones.
  for (const name of [...names].reverse()) db.runSync(`DELETE FROM ${name}`);
  for (const name of names) {
    const columns = db.getAllSync<{ name: string; type: string }>(`PRAGMA table_info(${name})`);
    const marks = columns.map(() => '?').join(', ');
    const sql = `INSERT INTO ${name} (${columns.map((one) => one.name).join(', ')}) VALUES (${marks})`;
    for (const row of tables[name] ?? []) {
      const values = columns.map((one) =>
        check(row[one.name] ?? null, one.type, `${name}.${one.name}`),
      );
      db.runSync(sql, ...values);
    }
  }
}

export function createBackup(db: Database, now: number): Backup {
  return {
    app: 'gymapp',
    version: migrations.length,
    exportedAt: now,
    tables: readTables(db),
  };
}

/** Replaces what is in the app. If it throws, nothing changed. */
export function restoreBackup(db: Database, { version, tables }: Backup): void {
  // An old file goes through the same migrations as the app of someone who updates it.
  const latest = withScratchDatabase((scratch) => {
    migrate(scratch, migrations.slice(0, version));
    scratch.withTransactionSync(() => replaceTables(scratch, tables));
    migrate(scratch);
    return readTables(scratch);
  });
  write(db, () => replaceTables(db, latest));
}

export function currentContents(db: Database): Contents {
  const count = (table: string) =>
    db.getFirstSync<{ rows: number }>(`SELECT count(*) AS rows FROM ${table}`)!.rows;
  return { routines: count('routine'), workouts: count('workout') };
}

const LAST_FILE = 'last_backup_at';

/** When the last file was created, in milliseconds. `null` if never. */
export function lastBackupAt(db: Database): number | null {
  const sql = 'SELECT value FROM setting WHERE name = ?';
  const row = db.getFirstSync<{ value: string }>(sql, LAST_FILE);
  return row && Number(row.value);
}

export function saveLastBackup(db: Database, time: number): void {
  const sql = 'INSERT OR REPLACE INTO setting (name, value) VALUES (?, ?)';
  write(db, () => db.runSync(sql, LAST_FILE, String(time)));
}
