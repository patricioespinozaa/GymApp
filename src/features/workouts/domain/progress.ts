import type { Effort } from './workout';

/** What was done of an exercise in one workout. */
export interface Session {
  workoutId: number;
  startedAt: number;
  sets: Effort[];
}

export interface Point {
  time: number;
  value: number;
}

export interface Progress {
  /** `amount` is repetitions or seconds, for an exercise that was never done with weight. */
  shows: 'weight' | 'amount';
  /** Best of each session, oldest first. */
  points: Point[];
}

export function progressOver(sessions: Session[]): Progress {
  const weighted = sessions.some(({ sets }) => sets.some((set) => set.weightKg));
  const points = sessions.map(({ startedAt, sets }) => ({
    time: startedAt,
    value: Math.max(...sets.map((set) => (weighted ? (set.weightKg ?? 0) : set.amount))),
  }));
  return { shows: weighted ? 'weight' : 'amount', points: points.reverse() };
}
