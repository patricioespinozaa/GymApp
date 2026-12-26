import { fireEvent, render, screen } from '@testing-library/react-native';

import { CurrentSet } from './current-set';
import { SetRow, type SetState } from './set-row';

const onEdit = jest.fn();
const onToggle = jest.fn();
const onMark = jest.fn();

const renderRow = (state: SetState) =>
  render(
    <SetRow
      number={3}
      effort="5,5 × 10"
      previous="5,5 × 9"
      state={state}
      onEdit={onEdit}
      onToggle={onToggle}
    />,
  );
const renderCurrent = (failed = false) =>
  render(
    <CurrentSet
      number={3}
      total={4}
      previous="5,5 × 9"
      values={[
        { label: 'Peso, 5,5 kg', text: '5,5', unit: 'kg' },
        { label: '10 repeticiones', text: '10' },
      ]}
      failed={failed}
      onEdit={onEdit}
      onMark={onMark}
    />,
  );

beforeEach(() => jest.clearAllMocks());

test.each([
  ['pending', false],
  ['failed', false],
  ['done', true],
] as const)('R-04, R-05: a %s set says whether it is checked', async (state, checked) => {
  await renderRow(state);
  expect(screen.getByRole('checkbox', { name: 'Serie 3 hecha', checked })).toBeTruthy();
});

test('R-05: a failed set keeps its values and says what to do', async () => {
  await renderRow('failed');
  expect(screen.getByText('5,5 × 10')).toBeTruthy();
  expect(screen.getByText('No se guardó. Toca la casilla para reintentar.')).toBeTruthy();
});

test('the values and the box call their own action', async () => {
  await renderRow('pending');
  await fireEvent.press(screen.getByRole('button', { name: 'Cambiar serie 3: 5,5 × 10, antes 5,5 × 9' }));
  expect(onEdit).toHaveBeenCalledTimes(1);
  await fireEvent.press(screen.getByRole('checkbox'));
  expect(onToggle).toHaveBeenCalledTimes(1);
});

test('R-05, R-27: the current set has a panel of its own that says which one it is', async () => {
  await renderCurrent();
  expect(screen.getByTestId('lit-panel')).toBeTruthy();
  expect(screen.getByText('Serie 3 de 4')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: '10 repeticiones' }));
  expect(onEdit).toHaveBeenCalledWith(1);
  await fireEvent.press(screen.getByRole('button', { name: 'Marcar serie' }));
  expect(onMark).toHaveBeenCalledTimes(1);
});

test('R-05: a current set that failed says what to press', async () => {
  await renderCurrent(true);
  expect(screen.getByText('No se guardó. Toca «Marcar serie» para reintentar.')).toBeTruthy();
});
