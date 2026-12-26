import { formatNumber } from '@/shared/lib/format';
import { parseEntry } from '@/shared/lib/number-entry';
import { formatWeight, readWeight, type WeightUnit } from '@/shared/lib/weight';

import type { Goal } from './routine';

export const GOAL_FIELDS = ['sets', 'weight', 'min', 'max', 'restSeconds'] as const;
export type GoalField = (typeof GOAL_FIELDS)[number];

/** A goal while it is typed, with the weight in the unit of the user. */
export type GoalEntry = Record<GoalField, string>;

export function toEntry(goal: Goal, unit: WeightUnit): GoalEntry {
  return {
    sets: formatNumber(goal.sets),
    weight: goal.weightKg === null ? '' : formatWeight(goal.weightKg, unit),
    min: formatNumber(goal.min),
    max: formatNumber(goal.max),
    restSeconds: formatNumber(goal.restSeconds),
  };
}

export type GoalProblem = 'sets' | 'min' | 'range';

/**
 * Goal that was typed, or the first thing to change in it. Without a top of the range, the
 * range is one number. `savedKg` is the weight before typing.
 */
export function readEntry(
  entry: GoalEntry,
  unit: WeightUnit,
  savedKg: number | null,
): { goal: Goal } | { problem: GoalProblem } {
  const sets = parseEntry(entry.sets);
  const min = parseEntry(entry.min);
  const max = parseEntry(entry.max) ?? min;
  if (!sets) return { problem: 'sets' };
  if (!min || !max) return { problem: 'min' };
  if (max < min) return { problem: 'range' };
  const weightKg = readWeight(entry.weight, unit, savedKg);
  return { goal: { sets, min, max, weightKg, restSeconds: parseEntry(entry.restSeconds) ?? 0 } };
}
