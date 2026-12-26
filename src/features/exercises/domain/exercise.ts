export const MUSCLES = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'legs',
  'glutes',
  'core',
] as const;

export type Muscle = (typeof MUSCLES)[number];

/** What a set of the exercise counts. */
export type Measure = 'reps' | 'seconds';

/** What its plates go on: nothing, a bar, one dumbbell or two. */
export const LOADS = ['none', 'bar', 'one', 'two'] as const;

export type Load = (typeof LOADS)[number];

/** An exercise as the user writes it. */
export interface ExerciseDraft {
  name: string;
  muscle: Muscle;
  measure: Measure;
  /** Done with one side and then the other, so each set is done twice. */
  perSide: boolean;
  load: Load;
}

export interface Exercise extends ExerciseDraft {
  id: number;
}

/** Text to compare: without accents, capitals or extra spaces. */
export function plain(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

/** Exercises whose name has every word of `query`, of one muscle or of all with `null`. */
export function findExercises(
  exercises: Exercise[],
  query: string,
  muscle: Muscle | null,
): Exercise[] {
  const words = plain(query).split(' ');
  return exercises.filter((exercise) => {
    const name = plain(exercise.name);
    return (!muscle || exercise.muscle === muscle) && words.every((word) => name.includes(word));
  });
}

/** What is wrong with a name, or `null`. `others` are the rest of the exercises. */
export function checkName(name: string, others: Exercise[]): 'empty' | 'taken' | null {
  const wanted = plain(name);
  if (!wanted) return 'empty';
  return others.some((other) => plain(other.name) === wanted) ? 'taken' : null;
}
