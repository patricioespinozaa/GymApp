import { checkName, findExercises, type Exercise } from './exercise';

const library: Exercise[] = [
  { id: 1, name: 'Copa de tríceps', muscle: 'triceps', measure: 'reps', perSide: false, load: 'none' },
  { id: 2, name: 'Pullover', muscle: 'back', measure: 'reps', perSide: false, load: 'none' },
  { id: 3, name: 'Patada de tríceps', muscle: 'triceps', measure: 'reps', perSide: true, load: 'none' },
];
const names = (found: Exercise[]) => found.map((exercise) => exercise.name);

describe('R-11: finding exercises', () => {
  test.each([
    ['triceps copa', null, ['Copa de tríceps']],
    ['  TRÍCEPS ', null, ['Copa de tríceps', 'Patada de tríceps']],
    ['', 'back', ['Pullover']],
    ['copa', 'back', []],
    ['', null, ['Copa de tríceps', 'Pullover', 'Patada de tríceps']],
  ] as const)('"%s" in %s', (query, muscle, expected) => {
    expect(names(findExercises(library, query, muscle))).toEqual(expected);
  });
});

test.each([
  ['  ', 'empty'],
  [' pullover', 'taken'],
  ['copa  de triceps', 'taken'],
  ['Remo', null],
])('R-12: the name "%s" is %s', (name, problem) => {
  expect(checkName(name, library)).toBe(problem);
});
