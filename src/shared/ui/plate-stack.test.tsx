import { render, screen } from '@testing-library/react-native';

import { PlateStack } from './plate-stack';

test.each([
  [[1.5, 1.25], 'Discos por lado: 1,5 + 1,25'],
  [[5, 2.5, 2.5], 'Discos por lado: 5 + 2,5 + 2,5'],
  [[20, ...Array<number>(8).fill(2.5)], 'Discos por lado: 20 + 8 × 2,5'],
  [[], 'Discos por lado: ninguno'],
])('R-39: %j is written in words', async (plates, words) => {
  await render(<PlateStack plates={plates} unit="kg" />);
  expect(screen.getByText(words)).toBeTruthy();
});
