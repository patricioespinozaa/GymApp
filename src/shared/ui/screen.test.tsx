import { render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Screen } from './screen';

const metrics = {
  frame: { x: 0, y: 0, width: 360, height: 640 },
  insets: { top: 24, right: 0, bottom: 48, left: 0 },
};
const show = (view: ReactNode) =>
  render(<SafeAreaProvider initialMetrics={metrics}>{view}</SafeAreaProvider>);
const space = () => screen.queryByTestId('system-bar-space');

test('a view leaves the space of the system bar unless something below does', async () => {
  await show(<Screen>{null}</Screen>);
  expect(space()).toHaveStyle({ height: 48 });
  await show(<Screen footer={<Text>Guardar</Text>}>{null}</Screen>);
  expect(space()).toBeNull();
  await show(<Screen inTabs>{null}</Screen>);
  expect(space()).toBeNull();
});
