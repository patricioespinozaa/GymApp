import type { Load } from '@/features/exercises';
import { weightDifference } from '@/shared/lib/weight';

export interface PlateDraft {
  weightKg: number;
  /** How many of them the user has. */
  count: number;
}

export interface Plate extends PlateDraft {
  id: number;
}

export type Implement = 'bar' | 'dumbbell';

/** What each one weighs without plates. 0 if the user does not count it. */
export type EmptyWeights = Record<Implement, number>;

export type Loading =
  /** Plates of each side, in kilograms, heaviest first. */
  | { plates: number[] }
  /** It cannot be reached. The closest weights that can, in kilograms, or `null`. */
  | { below: number | null; above: number | null };

/** In grams. A weight that was typed in pounds is not exact in kilograms. */
const MARGIN = 4;

/** The plates of a side, as a chain from the last one that was added. */
interface Side {
  kilograms: number;
  count: number;
  last?: { plateKg: number; before: Side };
}

function platesOf({ last }: Side): number[] {
  return last ? [...platesOf(last.before), last.plateKg] : [];
}

const grams = (kilograms: number) => Math.round(kilograms * 1000);

/**
 * Plates to load on each side for a weight, which with two dumbbells is the one of each. It
 * uses the fewest plates. `null` for an exercise without plates.
 */
export function platesFor(
  weightKg: number,
  load: Load,
  owned: PlateDraft[],
  empty: EmptyWeights,
): Loading | null {
  if (load === 'none') return null;
  const ends = load === 'two' ? 4 : 2;
  const emptyKg = empty[load === 'bar' ? 'bar' : 'dumbbell'];
  const target = grams((weightKg - emptyKg) / 2);
  const plates = owned
    .map((plate) => ({ ...plate, count: Math.floor(plate.count / ends) }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.weightKg - a.weightKg);

  // Every weight of a side up to the first one over the target, by its grams. The kilograms
  // are added without rounding, or the error would grow with each plate.
  const limit = target + grams(plates[0]?.weightKg ?? 0) + MARGIN;
  const sides = new Map<number, Side>([[0, { kilograms: 0, count: 0 }]]);
  for (const plate of plates) {
    for (const side of [...sides.values()]) {
      let before = side;
      for (let more = 1; more <= plate.count; more += 1) {
        before = {
          kilograms: before.kilograms + plate.weightKg,
          count: before.count + 1,
          last: { plateKg: plate.weightKg, before },
        };
        const heavier = grams(before.kilograms);
        if (heavier > limit) break;
        const known = sides.get(heavier);
        if (!known || known.count > before.count) sides.set(heavier, before);
      }
    }
  }

  const reached = [...sides].sort(([a], [b]) => a - b);
  const exact = reached
    .filter(([side]) => Math.abs(side - target) <= MARGIN)
    .sort(([, a], [, b]) => a.count - b.count);
  if (exact.length > 0) return { plates: platesOf(exact[0][1]) };
  const total = (one?: [number, Side]) => (one ? emptyKg + 2 * one[1].kilograms || null : null);
  return {
    below: total(reached.findLast(([side]) => side < target)),
    above: total(reached.find(([side]) => side > target)),
  };
}

export type PlateProblem = 'weight' | 'count' | 'taken';

/** What is wrong with a plate, or `null`. `others` are the rest of the plates. */
export function checkPlate(
  weightKg: number | null,
  count: number | null,
  others: Plate[],
): PlateProblem | null {
  if (!weightKg) return 'weight';
  if (!count) return 'count';
  return others.some((other) => weightDifference(other.weightKg, weightKg) === 0) ? 'taken' : null;
}
