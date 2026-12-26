import type { Database } from '@/shared/platform/database';
import { migrate, migrations } from '@/shared/platform/migrations';
import { emptyDatabase, testDatabase } from '@/shared/testing/test-database';

import { readBackup, type Backup } from '../domain/backup';
import {
  createBackup,
  currentContents,
  lastBackupAt,
  restoreBackup,
  saveLastBackup,
} from './backup-store';

jest.mock('@/shared/platform/open-database', () => ({
  withScratchDatabase: (task: (db: unknown) => unknown) =>
    task(jest.requireActual('@/shared/testing/test-database').emptyDatabase()),
}));

/** A routine and a workout in progress with a rest, so that every table has rows. */
function fill(db: Database): void {
  db.execSync(`
    INSERT INTO routine (id, name) VALUES (7, 'Torso');
    INSERT INTO routine_exercise VALUES (1, 7, 2, 1, 3, 8, 12, 5.5, 90);
    INSERT INTO workout (id, routine_id, name, started_at) VALUES (4, 7, 'Torso', 1000);
    INSERT INTO workout_exercise VALUES (5, 4, 2, 1, 1, 0, 8, 12, 90);
    INSERT INTO workout_set VALUES (6, 5, 1, 5.5, 10, 2000), (8, 5, 2, NULL, 9, NULL);
    INSERT INTO plate VALUES (1, 1.25, 4);
    INSERT INTO empty_weight VALUES ('bar', 20);
    UPDATE workout SET rest_set_id = 6, rest_ends_at = 92000, rest_seconds = 90;
  `);
}

/** Through text, as a real file. */
const through = (backup: Backup) =>
  readBackup(JSON.stringify(backup), migrations.length) as Backup;

let old: Database;
let phone: Database;

beforeEach(() => {
  old = testDatabase();
  fill(old);
  phone = testDatabase();
  phone.runSync("INSERT INTO routine (name) VALUES ('Otra')");
});

test('R-32, R-33: everything is the same in another phone', () => {
  const backup = createBackup(old, 5000);
  expect(Object.values(backup.tables).every((rows) => rows.length > 0)).toBe(true);
  restoreBackup(phone, through(backup));
  expect(createBackup(phone, 5000)).toEqual(backup);
  expect(currentContents(phone)).toMatchObject({ routines: 1, workouts: 1 });
});

test('R-33: importing twice, over its own data', () => {
  const backup = createBackup(old, 5000);
  restoreBackup(old, through(backup));
  restoreBackup(old, through(backup));
  expect(createBackup(old, 5000)).toEqual(backup);
});

test.each([
  ['points to a row that is not there', { id: 9, workout_exercise_id: 99, position: 1, weight_kg: null, amount: 8, done_at: null }],
  ['lacks a column', { id: 9, workout_exercise_id: 5, position: 3, amount: 8, done_at: null }],
  ['has a text in a number', { id: 9, workout_exercise_id: 5, position: 3, weight_kg: null, amount: 'ocho', done_at: null }],
])('R-33: nothing changes if a row %s', (_, row) => {
  const backup = createBackup(old, 5000);
  const before = createBackup(phone, 0);
  backup.tables.workout_set.push(row);
  expect(() => restoreBackup(phone, through(backup))).toThrow();
  expect(createBackup(phone, 0)).toEqual(before);
});

test('R-33: nothing changes if a table is missing', () => {
  const backup = createBackup(old, 5000);
  const before = createBackup(phone, 0);
  delete backup.tables.workout_set;
  expect(() => restoreBackup(phone, through(backup))).toThrow('workout_set');
  expect(createBackup(phone, 0)).toEqual(before);
});

test('R-34: a file of version 1, without workouts', () => {
  const first = emptyDatabase();
  migrate(first, migrations.slice(0, 1));
  first.runSync("INSERT INTO routine (name) VALUES ('Torso')");
  const tables = {
    exercise: first.getAllSync('SELECT * FROM exercise'),
    routine: first.getAllSync('SELECT * FROM routine'),
    routine_exercise: [],
  };
  const file = { app: 'gymapp', version: 1, exportedAt: 1, tables } as Backup;
  restoreBackup(phone, through(file));
  expect(phone.getAllSync('SELECT name FROM routine')).toEqual([{ name: 'Torso' }]);
  fill(phone);
  expect(currentContents(phone)).toMatchObject({ routines: 2, workouts: 1 });
});

test('R-32: when the last file was created stays in the phone', () => {
  expect(lastBackupAt(old)).toBeNull();
  saveLastBackup(old, 1000);
  saveLastBackup(old, 2000);
  expect(lastBackupAt(old)).toBe(2000);
  const backup = createBackup(old, 5000);
  expect(backup.tables.setting).toBeUndefined();
  restoreBackup(old, through(backup));
  expect(lastBackupAt(old)).toBe(2000);
});
