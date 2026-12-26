import { progressOver } from './progress';

const session = (startedAt: number, ...sets: [number | null, number][]) => ({
  workoutId: startedAt,
  startedAt,
  sets: sets.map(([weightKg, amount]) => ({ weightKg, amount })),
});

test('R-31: the best weight of each session, oldest first', () => {
  const sessions = [session(2, [5, 12], [5.5, 8]), session(1, [null, 15], [4, 10])];
  expect(progressOver(sessions)).toEqual({
    shows: 'weight',
    points: [
      { time: 1, value: 4 },
      { time: 2, value: 5.5 },
    ],
  });
});

test('R-31: without weight, the most repetitions or seconds', () => {
  const sessions = [session(2, [null, 40]), session(1, [null, 30], [0, 35])];
  expect(progressOver(sessions)).toMatchObject({ shows: 'amount', points: [{ value: 35 }, { value: 40 }] });
});
