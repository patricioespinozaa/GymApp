import { act, fireEvent, renderRouter, screen } from 'expo-router/testing-library';
import { Alert } from 'react-native';

import type { Database } from '@/shared/platform/database';

import { testDatabase } from './test-database';

let mockDb: Database;
const mockOpen = jest.fn(() => mockDb);
jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));
jest.mock('@/shared/platform/open-database', () => ({ openDatabase: () => mockOpen() }));

const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

/** Presses a button of the last system dialog. */
const answer = (label: string) =>
  act(async () => alert.mock.lastCall?.[2]?.find(({ text }) => text === label)?.onPress?.());
// The views below the one on screen stay mounted, so the last match is the visible one.
const press = (role: 'button' | 'checkbox' | 'tab', name: string | RegExp) =>
  fireEvent.press(screen.getAllByRole(role, { name }).at(-1)!);
const write = (label: string, value: string) =>
  fireEvent.changeText(screen.getAllByLabelText(label).at(-1)!, value);
const visible = (text: string | RegExp) => screen.queryAllByText(text).length > 0;
const open = (initialUrl = '/') => renderRouter('./src/app', { initialUrl });

beforeEach(() => {
  mockDb = testDatabase();
  alert.mockClear();
});

async function createTorso() {
  await open();
  await press('button', 'Crear rutina');
  await write('Nombre', 'Torso');
  await press('button', 'Crear rutina');
  await press('button', 'Añadir ejercicios');
  for (const name of ['Pullover', 'Aperturas']) {
    await write('Buscar ejercicio', name);
    await press('checkbox', new RegExp(name));
  }
  await press('button', 'Añadir 2 ejercicios');
}

test('R-09: it says that the database did not open, and tries again', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  mockOpen.mockImplementationOnce(() => {
    throw new Error('disk');
  });
  await open();
  expect(visible('No se pudieron abrir tus datos')).toBe(true);
  expect(visible('Rutinas')).toBe(false);
  await press('button', 'Reintentar');
  expect(visible('Rutinas')).toBe(true);
  log.mockRestore();
});

test('R-14: a routine needs a name', async () => {
  await open('/routine/new');
  await press('button', 'Crear rutina');
  expect(visible('Escribe un nombre')).toBe(true);
});

test('R-15, R-18: a routine is created with two exercises', async () => {
  await createTorso();
  expect(screen).toHavePathname('/routine/1');
  expect(visible('2 ejercicios · 6 series · cerca de 15 min')).toBe(true);
});

test('R-17: the goal of an exercise is typed and saved', async () => {
  await createTorso();
  await press('button', /^Pullover/);
  await press('button', /^Peso/);
  for (const key of ['5', 'Coma decimal', '5']) await press('button', key);
  await press('button', /^Reps mín/);
  for (const key of ['2', '0']) await press('button', key);
  await press('button', 'Guardar');
  expect(visible('El máximo no puede ser menor que el mínimo')).toBe(true);
  await press('button', /^Reps máx/);
  for (const key of ['2', '5']) await press('button', key);
  await press('button', 'Guardar');
  expect(visible('3 × 20 a 25 · descanso 1:30')).toBe(true);
  expect(visible('5,5 kg')).toBe(true);
});

test('R-14, R-16: a routine is sorted, renamed, copied and deleted', async () => {
  await createTorso();
  await press('button', 'Editar');
  await press('button', 'Subir Aperturas');
  expect(screen.getAllByRole('button', { name: 'Subir Aperturas' }).at(-1)).toBeDisabled();
  await press('button', 'Quitar Pullover');
  await answer('Quitar');
  expect(screen.queryByRole('button', { name: 'Quitar Pullover' })).toBeNull();
  await write('Nombre', 'Torso A');
  await press('button', 'Guardar nombre');
  await press('button', 'Hacer una copia');
  expect(screen).toHavePathname('/routine/2');
  expect(visible('Torso A (copia)')).toBe(true);
  await press('button', 'Editar');
  await press('button', 'Eliminar rutina');
  await answer('Eliminar');
  expect(screen).toHavePathname('/');
  expect(visible('Torso A')).toBe(true);
  expect(visible('Torso A (copia)')).toBe(false);
});

test('R-11, R-12: an exercise that is not found is created', async () => {
  await open('/exercises');
  await write('Buscar ejercicio', 'Remo en anillas');
  await press('button', 'Crear «Remo en anillas»');
  await press('button', 'Espalda');
  await press('button', 'Guardar');
  expect(screen).toHavePathname('/exercises');
  await press('button', /^Remo en anillas/);
  await write('Nombre', 'pullover');
  await press('button', 'Guardar');
  expect(visible('Ya tienes un ejercicio con ese nombre')).toBe(true);
  await press('button', 'Eliminar ejercicio');
  expect(alert.mock.lastCall?.[0]).toBe('¿Eliminar «Remo en anillas»?');
  await answer('Eliminar');
  expect(screen.queryByRole('button', { name: /^Remo en anillas/ })).toBeNull();
});

test('R-13: an exercise in use is not deleted', async () => {
  await createTorso();
  await press('button', 'Volver');
  await press('tab', 'Ejercicios');
  await write('Buscar ejercicio', 'Pullover');
  await press('button', /^Pullover/);
  expect(visible('Repeticiones. No se puede cambiar mientras esté en una rutina.')).toBe(true);
  expect(screen.queryByRole('button', { name: 'Segundos' })).toBeNull();
  await press('button', 'Eliminar ejercicio');
  expect(alert).toHaveBeenCalledWith(
    'Está en una rutina',
    'Quítalo antes de: Torso.',
    expect.anything(),
  );
});

test('R-08: what cannot be saved stays in the form', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  await open('/exercise/new');
  await write('Nombre', 'Remo en anillas');
  jest.spyOn(mockDb, 'runSync').mockImplementation(() => {
    throw new Error('disk full');
  });
  await press('button', 'Guardar');
  expect(alert.mock.lastCall?.[0]).toBe('No se pudo guardar');
  expect(screen).toHavePathname('/exercise/new');
  expect(screen.getByDisplayValue('Remo en anillas')).toBeTruthy();
  log.mockRestore();
});

test.each(['', '/edit', '/add', '/goal/1'])('/routine/99%s says it is gone', async (rest) => {
  await open(`/routine/99${rest}`);
  expect(visible(/ya no (existe|está en la rutina)$/)).toBe(true);
});
