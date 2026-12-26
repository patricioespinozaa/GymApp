import type { Exercise } from '@/features/exercises';

import type { Goal } from '../domain/routine';
import { goalText, weightText } from './text';

const exercise: Exercise = {
  id: 1,
  name: 'Remo a una mano',
  muscle: 'back',
  measure: 'reps',
  perSide: false,
  load: 'none',
};
const goal: Goal = { sets: 3, min: 8, max: 12, weightKg: 5.5, restSeconds: 120 };

test.each([
  [{}, {}, '3 × 8 a 12 · descanso 2:00'],
  [{ perSide: true }, {}, '3 × 8 a 12 por lado · descanso 2:00'],
  [{ measure: 'seconds' as const }, { min: 45, max: 45, restSeconds: 0 }, '3 × 45 s · sin descanso'],
])('R-17: the goal is written as "%3$s"', (exerciseChange, goalChange, expected) => {
  expect(goalText({ ...exercise, ...exerciseChange }, { ...goal, ...goalChange })).toBe(expected);
});

test('R-17: the weight', () => {
  expect(weightText(goal, 'kg')).toBe('5,5 kg');
  expect(weightText(goal, 'lb')).toBe('12,13 lb');
  expect(weightText({ ...goal, weightKg: null }, 'kg')).toBeUndefined();
});
