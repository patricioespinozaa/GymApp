import { contentsOf, fileName, readBackup } from './backup';

const file = {
  app: 'gymapp',
  version: 2,
  exportedAt: 1,
  tables: { exercise: [], routine: [{ id: 1, name: 'Torso' }], workout: [{ id: 1 }, { id: 2 }] },
};
const read = (change: object) => readBackup(JSON.stringify({ ...file, ...change }), 2);

test('R-33: a file of the app is read', () => {
  expect(read({})).toEqual(file);
  expect(contentsOf(file)).toEqual({ routines: 1, workouts: 2, exercises: 0, plates: 0 });
});

test.each([
  ['another app', { app: 'other' }],
  ['no version', { version: undefined }],
  ['no tables', { tables: undefined }],
  ['a table is missing', { tables: { exercise: [] } }],
  ['a table is not a list', { tables: { ...file.tables, workout: 'x' } }],
  ['a row has something else inside', { tables: { ...file.tables, routine: [{ id: [1] }] } }],
])('R-33: it is refused if %s', (_, change) => {
  expect(read(change)).toBe('other');
});

test('R-33: a file that is not JSON is refused', () => {
  expect(readBackup('%PDF-1.7', 2)).toBe('other');
  expect(readBackup('null', 2)).toBe('other');
});

test('R-34: a file of a newer version is told apart', () => {
  expect(read({ version: 3 })).toBe('newer');
  expect(read({ version: 1 })).toMatchObject({ version: 1 });
});

test('R-32: the name of the file has the date', () => {
  expect(fileName(new Date(2026, 0, 5).getTime())).toBe('gymapp-2026-01-05.json');
});
