import { testDatabase } from '@/shared/testing/test-database';

import {
  deletePlate,
  getEmptyWeights,
  listPlates,
  saveEmptyWeight,
  savePlate,
} from './plate-store';

test('R-38: plates are added, changed and removed', () => {
  const db = testDatabase();
  expect(listPlates(db)).toEqual([]);
  savePlate(db, { weightKg: 2.5, count: 4 });
  savePlate(db, { weightKg: 1.25, count: 4 });
  const [light, heavy] = listPlates(db);
  expect([light.weightKg, heavy.weightKg]).toEqual([1.25, 2.5]);
  savePlate(db, { weightKg: 1.5, count: 8 }, light.id);
  deletePlate(db, heavy.id);
  expect(listPlates(db)).toEqual([{ id: light.id, weightKg: 1.5, count: 8 }]);
});

test('R-38: the empty weights', () => {
  const db = testDatabase();
  expect(getEmptyWeights(db)).toEqual({ bar: 0, dumbbell: 0 });
  saveEmptyWeight(db, 'bar', 15);
  saveEmptyWeight(db, 'bar', 20);
  saveEmptyWeight(db, 'dumbbell', 2);
  saveEmptyWeight(db, 'dumbbell', null);
  expect(getEmptyWeights(db)).toEqual({ bar: 20, dumbbell: 0 });
});
