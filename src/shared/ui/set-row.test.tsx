import { fireEvent, render, screen } from '@testing-library/react-native';

import { SetRow, type SetState } from './set-row';

const onEdit = jest.fn();
const onToggle = jest.fn();

function renderSet(state: SetState) {
  return render(
    <SetRow
      number={3}
      previous="5,5 × 9"
      values={[
        { label: 'Peso 5,5 kg', text: '5,5' },
        { label: '10 repeticiones', text: '10' },
      ]}
      state={state}
      onEdit={onEdit}
      onToggle={onToggle}
    />,
  );
}

beforeEach(() => jest.clearAllMocks());

test.each([
  ['pending', false],
  ['current', false],
  ['failed', false],
  ['done', true],
] as const)('R-04, R-05: a %s set says whether it is checked', async (state, checked) => {
  await renderSet(state);
  expect(screen.getByRole('checkbox', { name: 'Serie 3 hecha', checked })).toBeTruthy();
});

test('R-05: a failed set keeps its values and says what to do', async () => {
  await renderSet('failed');
  expect(screen.getByText('5,5')).toBeTruthy();
  expect(screen.getByText('No se guardó. Toca la casilla para reintentar.')).toBeTruthy();
});

test('the values and the box call their own action', async () => {
  await renderSet('current');
  await fireEvent.press(screen.getByRole('button', { name: '10 repeticiones' }));
  expect(onEdit).toHaveBeenCalledWith(1);
  await fireEvent.press(screen.getByRole('checkbox'));
  expect(onToggle).toHaveBeenCalledTimes(1);
});

test('R-05: the current set has a mark and says so', async () => {
  await renderSet('current');
  expect(screen.getByLabelText('Serie 3, en curso')).toBeTruthy();
  expect(screen.getByTestId('current-mark')).toBeTruthy();
});

test('R-05: a pending set has no mark', async () => {
  await renderSet('pending');
  expect(screen.getByLabelText('Serie 3')).toBeTruthy();
  expect(screen.queryByTestId('current-mark')).toBeNull();
});
