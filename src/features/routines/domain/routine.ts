import type { Exercise, Measure } from '@/features/exercises';

/** What to do in each set of an exercise. */
export interface Goal {
  sets: number;
  /** Repetitions or seconds, as the exercise says. For one side if it is done by sides. */
  min: number;
  max: number;
  /** `null` without extra weight. */
  weightKg: number | null;
  restSeconds: number;
}

export interface RoutineExercise {
  id: number;
  exercise: Exercise;
  goal: Goal;
}

export interface Routine {
  id: number;
  name: string;
  exercises: RoutineExercise[];
}

/** Goal of an exercise that has just been added, with the rest that the user chose. */
export function firstGoal(measure: Measure, restSeconds: number): Goal {
  const range = measure === 'reps' ? { min: 8, max: 12 } : { min: 30, max: 45 };
  return { sets: 3, ...range, weightKg: null, restSeconds };
}

export function countSets(exercises: RoutineExercise[]): number {
  return exercises.reduce((total, { goal }) => total + goal.sets, 0);
}

const SECONDS_PER_REP = 4;

/** About how long the routine takes, in minutes, rounded up to 5. */
export function estimateMinutes(exercises: RoutineExercise[]): number {
  const seconds = exercises.reduce((total, { exercise, goal }) => {
    const middle = (goal.min + goal.max) / 2;
    const side = exercise.measure === 'reps' ? middle * SECONDS_PER_REP : middle;
    return total + goal.sets * (side * (exercise.perSide ? 2 : 1) + goal.restSeconds);
  }, 0);
  return Math.ceil(seconds / 300) * 5;
}
