import type { WeightUnit } from '@/shared/lib/weight';

import type { Database } from './database';
import { useStored, write } from './stored';

export interface Settings {
  weightUnit: WeightUnit;
  /** Rest of an exercise that has just been added. */
  restSeconds: number;
  /** `auto` follows the phone. */
  theme: 'auto' | 'light' | 'dark';
}

type Options = { [Name in keyof Settings]: readonly Settings[Name][] };

export const settingOptions: Options = {
  weightUnit: ['kg', 'lb'],
  restSeconds: [0, 30, 45, 60, 90, 120, 150, 180, 240, 300],
  theme: ['auto', 'light', 'dark'],
};

const defaults: Settings = { weightUnit: 'kg', restSeconds: 90, theme: 'auto' };

/** Names in the database. Do not change them: phones have them saved. */
const names: Record<keyof Settings, string> = {
  weightUnit: 'weight_unit',
  restSeconds: 'rest_seconds',
  theme: 'theme',
};

/** What the user chose. The default if they did not, or if it is not an option any more. */
export function getSetting<Name extends keyof Settings>(db: Database, name: Name): Settings[Name] {
  const sql = 'SELECT value FROM setting WHERE name = ?';
  const saved = db.getFirstSync<{ value: string }>(sql, names[name])?.value;
  const options: readonly Settings[Name][] = settingOptions[name];
  return options.find((option) => String(option) === saved) ?? defaults[name];
}

export function saveSetting<Name extends keyof Settings>(
  db: Database,
  name: Name,
  value: Settings[Name],
): void {
  const sql = 'INSERT OR REPLACE INTO setting (name, value) VALUES (?, ?)';
  write(db, () => db.runSync(sql, names[name], String(value)));
}

export function useSetting<Name extends keyof Settings>(name: Name): Settings[Name] {
  return useStored((db) => getSetting(db, name));
}
