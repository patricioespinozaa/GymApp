import type { Exercise } from '@/features/exercises';
import { weightDifference } from '@/shared/lib/weight';

/** What was done in a set, or what is about to be. */
export interface Effort {
  /** `null` without extra weight. */
  weightKg: number | null;
  /** Repetitions or seconds, as the exercise says. */
  amount: number;
}

export interface WorkoutSet extends Effort {
  id: number;
  /** When it was marked, in milliseconds, or `null` if it is still to do. */
  doneAt: number | null;
  /** The same set of the last finished workout with the exercise. */
  previous: Effort | null;
}

export interface WorkoutExercise {
  id: number;
  /** `perSide` is how it was done in this workout, even if the exercise changes later. */
  exercise: Exercise;
  goalMin: number;
  goalMax: number;
  restSeconds: number;
  sets: WorkoutSet[];
}

export interface Workout {
  id: number;
  name: string;
  /** Times in milliseconds. */
  startedAt: number;
  /** `null` while it is in progress. */
  finishedAt: number | null;
  rest: { endsAt: number; seconds: number } | null;
  exercises: WorkoutExercise[];
}

export const isDone = (set: WorkoutSet) => set.doneAt !== null;

export function countSets(exercises: WorkoutExercise[]): { done: number; total: number } {
  const sets = exercises.flatMap((entry) => entry.sets);
  return { done: sets.filter(isDone).length, total: sets.length };
}

/** How much of each exercise is done, from 0 to 1. */
export function progressOf(exercises: WorkoutExercise[]): number[] {
  return exercises.map((entry) => {
    const { done, total } = countSets([entry]);
    return done / total;
  });
}

/** Exercise to do now: the first with sets left. `null` if there are none. */
export function currentExercise(exercises: WorkoutExercise[]): WorkoutExercise | null {
  return exercises.find((entry) => entry.sets.some((set) => !isDone(set))) ?? null;
}

/** Kilograms moved in the marked sets. Sets in seconds or without weight add nothing. */
export function volumeKg(exercises: WorkoutExercise[]): number {
  return exercises.reduce((total, { exercise, sets }) => {
    if (exercise.measure !== 'reps') return total;
    const sides = exercise.perSide ? 2 : 1;
    const done = sets.filter(isDone);
    return total + done.reduce((sum, set) => sum + (set.weightKg ?? 0) * set.amount * sides, 0);
  }, 0);
}

/** Whether `a` is more than `b`: more weight or, with the same, more repetitions or seconds. */
export function isBetter(a: Effort, b: Effort): boolean {
  const difference = weightDifference(a.weightKg ?? 0, b.weightKg ?? 0);
  return difference > 0 || (difference === 0 && a.amount > b.amount);
}

export function bestOf<T extends Effort>(efforts: T[]): T | null {
  return efforts.reduce<T | null>(
    (best, one) => (best && !isBetter(one, best) ? best : one),
    null,
  );
}

/** Best marked set of each exercise, once even if it appears more than once. */
export function bestByExercise(
  exercises: WorkoutExercise[],
): { exercise: Exercise; best: WorkoutSet }[] {
  const all = new Map(exercises.map(({ exercise }) => [exercise.id, exercise]));
  return [...all.values()].flatMap((exercise) => {
    const same = exercises.filter((entry) => entry.exercise.id === exercise.id);
    const best = bestOf(same.flatMap(({ sets }) => sets.filter(isDone)));
    return best ? [{ exercise, best }] : [];
  });
}

const HOUR = 3_600_000;

/**
 * When a workout ends. If it was left open for more than an hour after its last set, it ends
 * at that set.
 */
export function endOf(lastDoneAt: number, now: number): number {
  return now - lastDoneAt > HOUR ? lastDoneAt : now;
}

/** Whole minutes between two times, at least one. */
export function minutesBetween(start: number, end: number): number {
  return Math.max(1, Math.round((end - start) / 60_000));
}
