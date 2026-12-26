import { emptyDatabase } from '@/shared/testing/test-database';

import type { Database } from '../database';
import { migrate, migrations, type Migration } from '.';

const versionOf = (db: Database) =>
  db.getFirstSync<{ user_version: number }>('PRAGMA user_version')?.user_version;

const addNote: Migration = (db) => db.execSync('ALTER TABLE routine ADD COLUMN note TEXT');

test('R-08: a new database gets the latest shape', () => {
  const db = emptyDatabase();
  migrate(db);
  expect(versionOf(db)).toBe(migrations.length);
  expect(db.getAllSync('SELECT * FROM routine')).toEqual([]);
});

test('R-08: opening it again changes nothing', () => {
  const db = emptyDatabase();
  migrate(db);
  const count = () => db.getFirstSync<{ n: number }>('SELECT count(*) AS n FROM exercise')?.n;
  const before = count();
  migrate(db);
  expect(count()).toBe(before);
});

test('R-09: data of an older version is kept', () => {
  const db = emptyDatabase();
  migrate(db);
  db.runSync('INSERT INTO routine (name) VALUES (?)', 'Torso');
  migrate(db, [...migrations, addNote]);
  expect(db.getAllSync('SELECT name, note FROM routine')).toEqual([{ name: 'Torso', note: null }]);
  expect(versionOf(db)).toBe(migrations.length + 1);
});

test('R-09: a migration that fails leaves the database as it was', () => {
  const db = emptyDatabase();
  migrate(db);
  const broken: Migration = (target) => target.execSync('ALTER TABLE nowhere ADD COLUMN x');
  expect(() => migrate(db, [...migrations, addNote, broken])).toThrow();
  expect(versionOf(db)).toBe(migrations.length);
  expect(() => db.getAllSync('SELECT note FROM routine')).toThrow();
});

test('R-09: a database of a newer version is refused', () => {
  const db = emptyDatabase();
  migrate(db, [...migrations, addNote]);
  expect(() => migrate(db)).toThrow('newer');
});
