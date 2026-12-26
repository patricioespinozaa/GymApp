import type { SQLiteDatabase } from 'expo-sqlite';

/** The calls that the stores use. Tests give them the SQLite of Node. */
export type Database = Pick<
  SQLiteDatabase,
  'execSync' | 'getAllSync' | 'getFirstSync' | 'runSync' | 'withTransactionSync'
>;
