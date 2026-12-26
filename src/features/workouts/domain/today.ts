import { dayStart, weekStart } from '@/shared/lib/dates';

/** Routine after the last one trained, in the order of the list. The first one if unknown. */
export function nextRoutine<T extends { id: number }>(
  routines: T[],
  lastTrained: number | null,
): T | null {
  const last = routines.findIndex((routine) => routine.id === lastTrained);
  return routines[(last + 1) % routines.length] ?? null;
}

/** For each day of this week, from Monday, whether one of the times is in it. */
export function trainedDays(times: number[], now: number): boolean[] {
  const monday = weekStart(now);
  return Array.from({ length: 7 }, (_, day) =>
    times.some((time) => time >= dayStart(monday, day) && time < dayStart(monday, day + 1)),
  );
}
