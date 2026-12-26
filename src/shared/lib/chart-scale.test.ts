import { axisMarks } from './chart-scale';

test.each([
  [[4, 5.5], [4, 4.5, 5, 5.5]],
  [[7.5, 7.5], [6.5, 7, 7.5, 8, 8.5]],
  [[12, 12], [10, 11, 12, 13, 14]],
  [[8, 9], [8, 9]],
  [[0, 0], [0, 1]],
  [[38, 102], [25, 50, 75, 100, 125]],
  [[1.25, 1.5], [1.2, 1.3, 1.4, 1.5]],
])('R-31: %j has the marks %j', (values, expected) => {
  expect(axisMarks(values)).toEqual(expected);
});

test('R-31: the marks cover the values, and are never more than five', () => {
  for (let low = 0; low < 60; low += 1.25) {
    for (let high = low; high < 200; high += 3.75) {
      const marks = axisMarks([low, high]);
      expect(marks[0]).toBeLessThanOrEqual(low);
      expect(marks.at(-1)).toBeGreaterThanOrEqual(high);
      expect(marks.length).toBeLessThanOrEqual(5);
    }
  }
});
