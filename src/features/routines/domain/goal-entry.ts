import { formatNumber } from '@/shared/lib/format';
import { parseEntry } from '@/shared/lib/number-entry';

import type { Goal } from './routine';

export const GOAL_FIELDS = ['sets', 'weightKg', 'min', 'max', 'restSeconds'] as const;
export type GoalField = (typeof GOAL_FIELDS)[number];

/** A goal while it is typed. */
export type GoalEntry = Record<GoalField, string>;

export function toEntry(goal: Goal): GoalEntry {
  return {
    sets: formatNumber(goal.sets),
    weightKg: goal.weightKg === null ? '' : formatNumber(goal.weightKg),
    min: formatNumber(goal.min),
    max: formatNumber(goal.max),
    restSeconds: formatNumber(goal.restSeconds),
  };
}

export type GoalProblem = 'sets' | 'min' | 'range';

/**
 * Goal that was typed, or the first thing to change in it. Without a top of the range, the
 * range is one number. Without weight or with 0, there is no extra weight.
 */
export function readEntry(entry: GoalEntry): { goal: Goal } | { problem: GoalProblem } {
  const sets = parseEntry(entry.sets);
  const min = parseEntry(entry.min);
  const max = parseEntry(entry.max) ?? min;
  if (!sets) return { problem: 'sets' };
  if (!min || !max) return { problem: 'min' };
  if (max < min) return { problem: 'range' };
  const weightKg = parseEntry(entry.weightKg) || null;
  return { goal: { sets, min, max, weightKg, restSeconds: parseEntry(entry.restSeconds) ?? 0 } };
}
