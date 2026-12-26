import type { Exercise } from '@/features/exercises';

import type { Goal } from '../domain/routine';
import { goalText, sizeText, weightText } from './text';

const exercise: Exercise = {
  id: 1,
  name: 'Remo a una mano',
  muscle: 'back',
  measure: 'reps',
  perSide: false,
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
  expect(weightText(goal)).toBe('5,5 kg');
  expect(weightText({ ...goal, weightKg: null })).toBeUndefined();
});

test('R-18: the size of a routine', () => {
  const item = { id: 1, exercise, goal };
  expect(sizeText([item])).toBe('1 ejercicio · 3 series · cerca de 10 min');
  const long = { ...item, goal: { ...goal, sets: 25 } };
  expect(sizeText([long])).toBe('1 ejercicio · 25 series · cerca de 1 h 10');
  expect(sizeText([{ ...item, goal: { ...goal, sets: 22 } }])).toMatch(/cerca de 1 h$/);
});
