import { listRoutines } from '@/features/routines';
import type { Database } from '@/shared/platform/database';
import { useStored } from '@/shared/platform/stored';

import { lastRoutineId } from '../data/workout-store';
import { nextRoutine } from '../domain/today';

export function readDueRoutineId(db: Database): number | null {
  return nextRoutine(listRoutines(db), lastRoutineId(db))?.id ?? null;
}

/** The routine that comes next. `null` without routines. */
export function useDueRoutineId(): number | null {
  return useStored(readDueRoutineId);
}
