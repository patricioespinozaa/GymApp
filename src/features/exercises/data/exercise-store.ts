import type { Database } from '@/shared/platform/database';
import { write } from '@/shared/platform/stored';

import { plain, type Exercise, type ExerciseDraft } from '../domain/exercise';

type Row = Omit<Exercise, 'perSide'> & { per_side: number };

const toExercise = ({ per_side, ...row }: Row): Exercise => ({ ...row, perSide: per_side === 1 });

/** The whole library, by name. */
export function listExercises(db: Database): Exercise[] {
  const rows = db.getAllSync<Row>('SELECT * FROM exercise');
  // Sorted here because SQLite puts accented letters after the "z".
  return rows.map(toExercise).sort((a, b) => (plain(a.name) < plain(b.name) ? -1 : 1));
}

/** Creates the exercise, or changes the one with `id`. Returns its id. */
export function saveExercise(db: Database, draft: ExerciseDraft, id?: number): number {
  const { name, muscle, measure, perSide, load } = draft;
  const values = [name.trim(), muscle, measure, perSide ? 1 : 0, load];
  return write(db, () => {
    if (id === undefined) {
      const sql =
        'INSERT INTO exercise (name, muscle, measure, per_side, load) VALUES (?, ?, ?, ?, ?)';
      return db.runSync(sql, ...values).lastInsertRowId;
    }
    const sql =
      'UPDATE exercise SET name = ?, muscle = ?, measure = ?, per_side = ?, load = ? WHERE id = ?';
    db.runSync(sql, ...values, id);
    return id;
  });
}

/** Names of the routines that use an exercise. */
export function routinesWith(db: Database, id: number): string[] {
  const sql = `SELECT name FROM routine
    WHERE id IN (SELECT routine_id FROM routine_exercise WHERE exercise_id = ?) ORDER BY id`;
  return db.getAllSync<{ name: string }>(sql, id).map((row) => row.name);
}

/** Whether a workout has the exercise. */
export function isRecorded(db: Database, id: number): boolean {
  return db.getFirstSync('SELECT 1 FROM workout_exercise WHERE exercise_id = ? LIMIT 1', id) !== null;
}

/** Throws if a routine or a workout uses it. */
export function deleteExercise(db: Database, id: number): void {
  write(db, () => db.runSync('DELETE FROM exercise WHERE id = ?', id));
}
