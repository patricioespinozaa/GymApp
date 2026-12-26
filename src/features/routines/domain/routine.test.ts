import type { Exercise } from '@/features/exercises';

import { readEntry, toEntry, type GoalEntry } from './goal-entry';
import { countSets, estimateMinutes, firstGoal, type Goal, type RoutineExercise } from './routine';

const goal: Goal = { sets: 3, min: 8, max: 12, weightKg: 5.5, restSeconds: 120 };
const entry: GoalEntry = { sets: '3', min: '8', max: '12', weight: '5,5', restSeconds: '120' };

function item(change: Partial<Exercise>, itsGoal: Goal = goal): RoutineExercise {
  const exercise: Exercise = {
    id: 1,
    name: 'Pullover',
    muscle: 'back',
    measure: 'reps',
    perSide: false,
    load: 'none',
    ...change,
  };
  return { id: 1, exercise, goal: itsGoal };
}

describe('R-17: reading a goal', () => {
  test('a goal is typed and read back', () => {
    expect(toEntry(goal, 'kg')).toEqual(entry);
    expect(readEntry(entry, 'kg', null)).toEqual({ goal });
  });

  test.each([
    ['no sets', { sets: '' }, 'sets'],
    ['0 sets', { sets: '0' }, 'sets'],
    ['no repetitions', { min: '' }, 'min'],
    ['0 repetitions', { min: '0', max: '0' }, 'min'],
    ['a range that goes backwards', { min: '12', max: '8' }, 'range'],
  ])('%s is a problem', (_, change, problem) => {
    expect(readEntry({ ...entry, ...change }, 'kg', null)).toEqual({ problem });
  });

  test('what is left empty', () => {
    const read = readEntry({ ...entry, max: '', weight: '', restSeconds: '' }, 'kg', null);
    expect(read).toEqual({ goal: { ...goal, max: 8, weightKg: null, restSeconds: 0 } });
  });

  test('R-35: in pounds, a weight that was not changed stays as it was', () => {
    const pounds = toEntry(goal, 'lb');
    expect(pounds.weight).toBe('12,13');
    expect(readEntry(pounds, 'lb', goal.weightKg)).toEqual({ goal });
  });

  test('a new exercise has a goal that can be saved', () => {
    const first = firstGoal('seconds', 45);
    expect(readEntry(toEntry(first, 'kg'), 'kg', null)).toEqual({ goal: first });
  });
});

describe('R-18: size of a routine', () => {
  test.each([
    ['repetitions', item({}), 10],
    ['two sides', item({ perSide: true }), 10],
    ['seconds', item({ measure: 'seconds' }, { ...goal, min: 60, max: 60, sets: 5 }), 15],
  ])('%s', (_, one, minutes) => {
    expect(estimateMinutes([one])).toBe(minutes);
  });

  test('the sets are added up', () => {
    const items = [item({}), item({}, { ...goal, sets: 4 })];
    expect(countSets(items)).toBe(7);
    expect(estimateMinutes(items)).toBe(20);
    expect(estimateMinutes([])).toBe(0);
  });
});
