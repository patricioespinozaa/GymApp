import { fireEvent, render, screen } from '@testing-library/react-native';

import { ComponentGalleryScreen } from './component-gallery-screen';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const press = (role: 'button' | 'tab', name: string) =>
  fireEvent.press(screen.getByRole(role, { name }));

beforeEach(() => render(<ComponentGalleryScreen />));

test('R-06: the pad types the weight, and has no comma for repetitions', async () => {
  await press('button', 'Borrar');
  await press('button', '2');
  await press('button', '5');
  expect(screen.getByRole('button', { name: 'Peso 5,25 kg', selected: true })).toBeTruthy();

  await press('button', 'Reps 10');
  expect(screen.queryByRole('button', { name: 'Coma decimal' })).toBeNull();
  await press('button', '5');
  expect(screen.getByRole('button', { name: 'Reps 105' })).toBeTruthy();
});

test('R-05: a failed set can be tried again', async () => {
  await fireEvent.press(screen.getByRole('checkbox', { name: 'Serie 2 hecha' }));
  expect(screen.getByRole('checkbox', { name: 'Serie 2 hecha', checked: true })).toBeTruthy();
  expect(screen.queryByText(/No se guardó/)).toBeNull();
});

test('the rest timer changes in steps of 15 seconds, up to the whole rest', async () => {
  await press('button', 'Quitar 15 segundos');
  expect(screen.getByText('1:09')).toBeTruthy();
  for (let i = 0; i < 5; i += 1) await press('button', 'Agregar 15 segundos');
  expect(screen.getByText('2:00')).toBeTruthy();
});

test('R-04: tabs and chips say which one is selected', async () => {
  await press('tab', 'Rutinas');
  expect(screen.getByRole('tab', { name: 'Rutinas', selected: true })).toBeTruthy();
  await press('button', 'Pecho');
  expect(screen.getByRole('button', { name: 'Pecho', selected: true })).toBeTruthy();
});
