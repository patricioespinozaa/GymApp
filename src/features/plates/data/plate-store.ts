import type { Database } from '@/shared/platform/database';
import { write } from '@/shared/platform/stored';

import type { EmptyWeights, Implement, Plate, PlateDraft } from '../domain/plates';

/** Every plate, lightest first. */
export function listPlates(db: Database): Plate[] {
  const sql = 'SELECT id, weight_kg AS weightKg, count FROM plate ORDER BY weight_kg';
  return db.getAllSync<Plate>(sql);
}

/** Adds plates, or changes the ones with `id`. */
export function savePlate(db: Database, { weightKg, count }: PlateDraft, id?: number): void {
  const sql =
    id === undefined
      ? 'INSERT INTO plate (weight_kg, count) VALUES (?, ?)'
      : 'UPDATE plate SET weight_kg = ?, count = ? WHERE id = ?';
  write(db, () => db.runSync(sql, weightKg, count, ...(id === undefined ? [] : [id])));
}

export function deletePlate(db: Database, id: number): void {
  write(db, () => db.runSync('DELETE FROM plate WHERE id = ?', id));
}

export function getEmptyWeights(db: Database): EmptyWeights {
  const rows = db.getAllSync<{ kind: Implement; weight: number }>(
    'SELECT kind, weight_kg AS weight FROM empty_weight',
  );
  const weights: EmptyWeights = { bar: 0, dumbbell: 0 };
  for (const { kind, weight } of rows) weights[kind] = weight;
  return weights;
}

/** `null` if the user does not count it. */
export function saveEmptyWeight(db: Database, kind: Implement, weightKg: number | null): void {
  write(db, () => {
    db.runSync('DELETE FROM empty_weight WHERE kind = ?', kind);
    if (weightKg !== null) {
      db.runSync('INSERT INTO empty_weight (kind, weight_kg) VALUES (?, ?)', kind, weightKg);
    }
  });
}
