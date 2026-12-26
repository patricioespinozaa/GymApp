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
  /** `amount` is repetitions or seconds, until two sessions have weight. */
  shows: 'weight' | 'amount';
  /** Best of each session that counts, oldest first. */
  points: Point[];
}

const bestWeight = ({ sets }: Session) => Math.max(...sets.map((set) => set.weightKg ?? 0));
const bestAmount = ({ sets }: Session) => Math.max(...sets.map((set) => set.amount));

/** `sessions` come newest first. */
export function progressOver(sessions: Session[]): Progress {
  // A session without weight says nothing about the weight: as 0 kg it would be a false drop.
  const weighted = sessions.filter((session) => bestWeight(session) > 0);
  const byWeight = weighted.length > 1;
  const points = (byWeight ? weighted : sessions).map((session) => ({
    time: session.startedAt,
    value: byWeight ? bestWeight(session) : bestAmount(session),
  }));
  return { shows: byWeight ? 'weight' : 'amount', points: points.reverse() };
}
