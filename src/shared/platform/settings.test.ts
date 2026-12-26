import { testDatabase } from '@/shared/testing/test-database';

import { getSetting, saveSetting } from './settings';

test('R-35 to R-37: a new phone has the default settings', () => {
  const db = testDatabase();
  expect(getSetting(db, 'weightUnit')).toBe('kg');
  expect(getSetting(db, 'restSeconds')).toBe(90);
  expect(getSetting(db, 'theme')).toBe('auto');
});

test('R-35 to R-37: a setting is saved and can change again', () => {
  const db = testDatabase();
  saveSetting(db, 'restSeconds', 120);
  saveSetting(db, 'restSeconds', 0);
  saveSetting(db, 'theme', 'dark');
  expect(getSetting(db, 'restSeconds')).toBe(0);
  expect(getSetting(db, 'theme')).toBe('dark');
  expect(getSetting(db, 'weightUnit')).toBe('kg');
});

test('a value that this version does not know is read as the default', () => {
  const db = testDatabase();
  db.runSync("INSERT INTO setting VALUES ('weight_unit', 'st')");
  expect(getSetting(db, 'weightUnit')).toBe('kg');
});
