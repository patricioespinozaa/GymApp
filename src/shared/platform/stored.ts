import { createContext, useContext, useSyncExternalStore } from 'react';

import type { Database } from './database';

export const DatabaseContext = createContext<Database | null>(null);

/** Goes up with each write, so that the views know when to read again. */
let version = 0;
const views = new Set<() => void>();

function subscribe(view: () => void): () => void {
  views.add(view);
  return () => views.delete(view);
}

/**
 * Runs a change as one transaction and tells the views. When it returns, the change is on
 * the phone; if `change` throws, nothing was saved. Do not nest it.
 */
export function write<T>(db: Database, change: () => T): T {
  let result!: T;
  db.withTransactionSync(() => {
    result = change();
  });
  version += 1;
  views.forEach((view) => view());
  return result;
}

export function useDatabase(): Database {
  const db = useContext(DatabaseContext);
  if (!db) throw new Error('useDatabase needs a DatabaseProvider');
  return db;
}

// `_version` is an argument so that React Compiler reads again when it changes.
function readAt<T>(db: Database, read: (db: Database) => T, _version: number): T {
  return read(db);
}

/** What `read` finds, up to date after each write. */
export function useStored<T>(read: (db: Database) => T): T {
  const db = useDatabase();
  const current = useSyncExternalStore(
    subscribe,
    () => version,
    () => version,
  );
  return readAt(db, read, current);
}
