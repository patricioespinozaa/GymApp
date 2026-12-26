export type Value = string | number | null;
export type Row = Record<string, Value>;

/** Everything that the user has, as it goes in the file. */
export interface Backup {
  app: 'gymapp';
  /** Version of the database that wrote it. */
  version: number;
  /** Time in milliseconds. */
  exportedAt: number;
  /** Rows of each table, by the name of the table. */
  tables: Record<string, Row[]>;
}

/** `other`: it is not from this app, or it is damaged. `newer`: the app has to be updated. */
export type BackupProblem = 'other' | 'newer';

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isRow = (value: unknown): value is Row =>
  isObject(value) &&
  Object.values(value).every(
    (one) => one === null || typeof one === 'string' || typeof one === 'number',
  );

function parse(content: string): unknown {
  try {
    return JSON.parse(content);
  } catch {
    return null;
  }
}

/** Reads a file. `latest` is the version of the database of this app. */
export function readBackup(content: string, latest: number): Backup | BackupProblem {
  const file = parse(content);
  if (!isObject(file) || file.app !== 'gymapp') return 'other';
  const { version, exportedAt, tables } = file;
  if (!Number.isInteger(version) || (version as number) < 1) return 'other';
  if ((version as number) > latest) return 'newer';
  if (typeof exportedAt !== 'number' || !isObject(tables)) return 'other';
  if (!Array.isArray(tables.exercise) || !Array.isArray(tables.routine)) return 'other';
  const complete = Object.values(tables).every((rows) => Array.isArray(rows) && rows.every(isRow));
  return complete ? (file as unknown as Backup) : 'other';
}

/** How much there is, to compare before replacing it. */
export interface Contents {
  routines: number;
  workouts: number;
  exercises: number;
  /** Kinds of plates and what the bar and the dumbbells weigh. */
  plates: number;
}

export function contentsOf({ tables }: Pick<Backup, 'tables'>): Contents {
  return {
    routines: tables.routine.length,
    workouts: tables.workout?.length ?? 0,
    exercises: tables.exercise.length,
    plates: (tables.plate?.length ?? 0) + (tables.empty_weight?.length ?? 0),
  };
}

/** "gymapp-2026-12-26.json", with the date of the phone. */
export function fileName(time: number): string {
  const date = new Date(time);
  const parts = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
  return `gymapp-${parts.map((part) => String(part).padStart(2, '0')).join('-')}.json`;
}
