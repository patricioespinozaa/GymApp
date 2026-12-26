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

test('R-31: a session without weight is not a drop to zero', () => {
  const sessions = [session(3, [22, 8]), session(2, [null, 15]), session(1, [20, 8])];
  expect(progressOver(sessions).points.map(({ value }) => value)).toEqual([20, 22]);
});

test('R-31: one session with weight does not hide the repetitions of the others', () => {
  const sessions = [session(3, [5, 6]), session(2, [null, 15]), session(1, [null, 12])];
  expect(progressOver(sessions)).toMatchObject({
    shows: 'amount',
    points: [{ value: 12 }, { value: 15 }, { value: 6 }],
  });
});

test('R-31: without weight, the most repetitions or seconds', () => {
  const sessions = [session(2, [null, 40]), session(1, [null, 30], [0, 35])];
  expect(progressOver(sessions)).toMatchObject({ shows: 'amount', points: [{ value: 35 }, { value: 40 }] });
});
