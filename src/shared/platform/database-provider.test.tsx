import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { testDatabase } from '@/shared/testing/test-database';

import { DatabaseProvider } from './database-provider';
import { useStored, write } from './stored';

function RoutineNames() {
  const rows = useStored((db) => db.getAllSync<{ name: string }>('SELECT name FROM routine'));
  return <Text>{rows.map((row) => row.name).join(', ') || 'none'}</Text>;
}

test('R-08: the views read again after a write', async () => {
  const db = testDatabase();
  await render(
    <DatabaseProvider open={() => db}>
      <RoutineNames />
    </DatabaseProvider>,
  );
  expect(screen.getByText('none')).toBeTruthy();
  await act(async () => {
    write(db, () => db.runSync('INSERT INTO routine (name) VALUES (?)', 'Torso'));
  });
  expect(screen.getByText('Torso')).toBeTruthy();
});

test('R-08: a write that fails saves nothing', () => {
  const db = testDatabase();
  expect(() =>
    write(db, () => {
      db.runSync('INSERT INTO routine (name) VALUES (?)', 'Torso');
      throw new Error('stop');
    }),
  ).toThrow('stop');
  expect(db.getAllSync('SELECT * FROM routine')).toEqual([]);
});

test('R-09: it says that the database did not open, and tries again', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  const open = jest.fn(testDatabase).mockImplementationOnce(() => {
    throw new Error('disk');
  });
  await render(
    <DatabaseProvider open={open}>
      <Text>Rutinas</Text>
    </DatabaseProvider>,
  );
  expect(screen.getByText('No se pudieron abrir tus datos')).toBeTruthy();
  expect(screen.queryByText('Rutinas')).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Reintentar' }));
  expect(screen.getByText('Rutinas')).toBeTruthy();
  log.mockRestore();
});
