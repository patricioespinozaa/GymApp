import { act, fireEvent, renderRouter, screen } from 'expo-router/testing-library';
import { Alert, Appearance, Vibration } from 'react-native';

import type { Database } from '@/shared/platform/database';

import { palettes } from '@/shared/theme/tokens';

import { testDatabase } from './test-database';

let mockDb: Database;
const mockOpen = jest.fn(() => mockDb);
jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));
jest.mock('@/shared/platform/open-database', () => ({
  openDatabase: () => mockOpen(),
  withScratchDatabase: (task: (db: unknown) => unknown) =>
    task(jest.requireActual('./test-database').emptyDatabase()),
}));

const mockShare = jest.fn();
jest.mock('expo-sharing', () => ({ shareAsync: (uri: string) => mockShare(uri) }));
/** Content of the last file that was written, which is also the one that is picked. */
let mockFile: string | null = null;
jest.mock('expo-file-system', () => ({
  Paths: { cache: 'cache' },
  File: class {
    static async pickFileAsync(): Promise<object> {
      return { result: mockFile === null ? null : { text: async () => mockFile } };
    }
    uri: string;
    constructor(...parts: string[]) {
      this.uri = parts.join('/');
    }
    create() {}
    writeSync(content: string) {
      mockFile = content;
    }
  },
}));

const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

/** Presses a button of the last system dialog. */
const answer = (label: string) =>
  act(async () => alert.mock.lastCall?.[2]?.find(({ text }) => text === label)?.onPress?.());
// The views below the one on screen stay mounted, so the last match is the visible one.
const press = (role: 'button' | 'checkbox' | 'radio' | 'tab', name: string | RegExp) =>
  fireEvent.press(screen.getAllByRole(role, { name }).at(-1)!);
const write = (label: string, value: string) =>
  fireEvent.changeText(screen.getAllByLabelText(label).at(-1)!, value);
const visible = (text: string | RegExp) => screen.queryAllByText(text).length > 0;
const open = (initialUrl = '/') => renderRouter('./src/app', { initialUrl });

beforeEach(() => {
  mockDb = testDatabase();
  mockFile = null;
  mockShare.mockReset();
  alert.mockClear();
});

async function createTorso() {
  await open('/routines');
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
  expect(visible('Hoy')).toBe(false);
  await press('button', 'Reintentar');
  expect(visible('Hoy')).toBe(true);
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
  for (const fact of ['2', '6', '15 min']) expect(visible(fact)).toBe(true);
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
  expect(screen).toHavePathname('/routines');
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
  await press('button', 'Editar');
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
  await press('button', 'Editar');
  expect(visible('Repeticiones. No se puede cambiar porque ya lo usas.')).toBe(true);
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

const box = (set: number) => screen.getAllByRole('checkbox', { name: `Serie ${set} hecha` }).at(-1)!;

describe('a workout', () => {
  beforeEach(async () => {
    await createTorso();
    await press('button', 'Empezar');
  });

  test('R-19, R-21: it goes on after closing the app', async () => {
    await press('button', 'Marcar serie');
    expect(box(1)).toBeChecked();
    await screen.unmount();
    await open();
    expect(visible('En curso')).toBe(true);
    expect(visible(/ · 1 de 6 series$/)).toBe(true);
    await press('button', 'Seguir entrenando');
    expect(box(1)).toBeChecked();
    expect(visible('Serie 2 de 3')).toBe(true);
  });

  test('R-21: a set that cannot be saved stays not marked and says so', async () => {
    const log = jest.spyOn(console, 'error').mockImplementation(() => {});
    const run = jest.spyOn(mockDb, 'runSync').mockImplementation(() => {
      throw new Error('disk full');
    });
    await press('button', 'Marcar serie');
    expect(visible('Serie 1 de 3')).toBe(true);
    expect(visible('No se guardó. Toca «Marcar serie» para reintentar.')).toBe(true);
    run.mockRestore();
    // It can also be saved from its own view.
    await fireEvent.press(screen.getAllByRole('button', { name: 'Peso, sin peso' })[0]);
    await press('button', 'Guardar serie');
    expect(box(1)).toBeChecked();
    expect(visible(/^No se guardó/)).toBe(false);
    log.mockRestore();
  });

  test('R-22: a set is typed, and its weight passes to the next ones', async () => {
    await fireEvent.press(screen.getAllByRole('button', { name: 'Peso, sin peso' })[0]);
    for (const key of ['7', 'Coma decimal', '5']) await press('button', key);
    await press('button', /^Reps/);
    await press('button', '0');
    await press('button', 'Guardar serie');
    expect(visible('Escribe las repeticiones')).toBe(true);
    await press('button', '9');
    await press('button', 'Guardar serie');
    expect(box(1)).toBeChecked();
    for (const text of ['7,5 × 9', '7,5', '7,5 × 8']) expect(visible(text)).toBe(true);
  });

  test('R-22: a recorded set is removed only after confirming it', async () => {
    await press('button', 'Marcar serie');
    await press('button', /^Cambiar serie 1/);
    await press('button', 'Quitar serie');
    expect(alert.mock.lastCall?.[0]).toBe('¿Quitar esta serie?');
    await answer('Quitar');
    expect(visible('Serie 1 de 2')).toBe(true);
    // The one that is not recorded yet goes at once.
    alert.mockClear();
    await press('button', '8 repeticiones');
    await press('button', 'Quitar serie');
    expect(alert).not.toHaveBeenCalled();
    expect(visible('Serie 1 de 1')).toBe(true);
  });

  test('R-22: a set without weight is corrected by its repetitions', async () => {
    await press('button', 'Marcar serie');
    await press('button', 'Cambiar serie 1: 8 reps');
    await press('button', '9');
    await press('button', 'Guardar serie');
    expect(visible('9 reps')).toBe(true);
  });

  test('R-23: the rest runs, changes and is skipped', async () => {
    expect(screen.queryByRole('button', { name: 'Saltar' })).toBeNull();
    await press('button', 'Marcar serie');
    expect(visible('1:30')).toBe(true);
    await press('button', 'Quitar 15 segundos');
    expect(visible('1:15')).toBe(true);
    await press('button', 'Saltar');
    expect(screen.queryByRole('button', { name: 'Saltar' })).toBeNull();
  });

  test('R-23: the phone vibrates when the rest ends', async () => {
    const vibrate = jest.spyOn(Vibration, 'vibrate').mockImplementation(() => {});
    await press('button', 'Marcar serie');
    // The router's testing library uses fake timers.
    await act(async () => jest.advanceTimersByTime(89_000));
    expect(vibrate).not.toHaveBeenCalled();
    await act(async () => jest.advanceTimersByTime(1000));
    expect(vibrate).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button', { name: 'Saltar' })).toBeNull();
  });

  test('R-24, R-25: finishing asks about the sets left and shows the summary', async () => {
    await press('button', 'Marcar serie');
    await press('button', 'Terminar');
    expect(alert.mock.lastCall?.[0]).toBe('Quedan 5 series sin marcar');
    await answer('Terminar');
    expect(visible(/^Guardado · /)).toBe(true);
    expect(visible('Reps: 8')).toBe(true);
    expect(visible('Marca nueva')).toBe(false);
    await press('button', 'Listo');
    expect(screen).toHavePathname('/');
    expect(visible('1 entrenamiento')).toBe(true);
    expect(visible('Hoy · 1 serie · 1 min')).toBe(true);
  });

  test('R-20, R-25: the second time shows the last one and its new mark', async () => {
    await press('button', 'Marcar serie');
    await press('button', 'Terminar');
    await answer('Terminar');
    await press('button', 'Listo');
    await act(async () => jest.advanceTimersByTime(60_000));
    await press('button', 'Empezar');
    expect(visible('8')).toBe(true);
    await press('button', '8 repeticiones');
    await press('button', '9');
    await press('button', 'Guardar serie');
    await press('button', 'Terminar');
    await answer('Terminar');
    expect(visible('Marca nueva')).toBe(true);
  });

  test('R-24: a workout without marked sets is discarded', async () => {
    await press('button', 'Terminar');
    expect(alert.mock.lastCall?.[0]).toBe('No has marcado ninguna serie');
    await answer('Descartar');
    expect(screen).toHavePathname('/');
    expect(visible('En curso')).toBe(false);
    expect(visible('Te toca')).toBe(true);
  });

  test('R-13: an exercise with recorded sets is not deleted', async () => {
    await press('button', 'Marcar serie');
    await press('button', 'Volver');
    await press('tab', 'Ejercicios');
    await write('Buscar ejercicio', 'Pullover');
    await press('button', /^Pullover/);
    await press('button', 'Editar');
    await press('button', 'Eliminar ejercicio');
    expect(alert.mock.lastCall?.[0]).toBe('Tiene series guardadas');
  });
});

describe('looking back', () => {
  const DAY = 24 * 60 * 60_000;
  /** Trains one set of the routine and saves it, some days ago. */
  async function train(weight: string, daysAgo: number) {
    await press('button', 'Empezar');
    await press('button', /^Peso, /);
    for (const key of weight) await press('button', key);
    await press('button', 'Guardar serie');
    await press('button', 'Terminar');
    await answer('Terminar');
    await press('button', 'Listo');
    mockDb.runSync(
      `UPDATE workout SET started_at = started_at - ?, finished_at = finished_at - ?
      WHERE id = (SELECT max(id) FROM workout)`,
      daysAgo * DAY,
      daysAgo * DAY,
    );
  }

  beforeEach(async () => {
    jest.setSystemTime(new Date(2026, 11, 26, 18));
    await createTorso();
  });

  test('R-28, R-29: a workout is found in its month and deleted', async () => {
    await train('5', 40);
    await train('6', 0);
    await press('tab', 'Historial');
    expect(visible('Diciembre 2026')).toBe(true);
    expect(visible('Sábado 26 · 1 serie · 1 min')).toBe(true);
    expect(screen.getByRole('button', { name: 'Mes siguiente' })).toBeDisabled();
    await press('button', 'Mes anterior');
    expect(visible('Noviembre 2026')).toBe(true);
    expect(screen.getByLabelText('Días entrenados: 16')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Mes anterior' })).toBeDisabled();

    await press('button', /^Torso.*Lunes 16/);
    await press('button', 'Eliminar entrenamiento');
    expect(alert.mock.lastCall?.[0]).toBe('¿Eliminar este entrenamiento?');
    await answer('Eliminar');
    expect(visible('Sin entrenamientos este mes')).toBe(true);
  });

  test('R-30, R-31: the progress of an exercise', async () => {
    await train('4', 14);
    await press('tab', 'Ejercicios');
    await write('Buscar ejercicio', 'Pullover');
    await press('button', /^Pullover/);
    expect(visible('La gráfica aparece desde la segunda sesión.')).toBe(true);
    await press('button', 'Volver');
    await press('tab', 'Hoy');
    await train('6', 0);
    await press('tab', 'Ejercicios');
    await press('button', /^Pullover/);
    const label = 'Mejor peso por sesión (kg): 4 el 12 dic, 6 el 26 dic';
    expect(screen.getByRole('image', { name: label })).toBeTruthy();
    expect(visible('6 × 8')).toBe(true);
    await press('button', /^12 dic/);
    expect(visible('Guardado · Sábado 12 de diciembre')).toBe(true);
  });

  test('R-30: an exercise that was never trained', async () => {
    await screen.unmount();
    await open('/exercises');
    await write('Buscar ejercicio', 'Dominadas');
    await press('button', /^Dominadas/);
    expect(visible('Aún no lo has entrenado')).toBe(true);
  });
});

test('R-27: "Rutinas" lights the routine that is due, and only that one', async () => {
  await createTorso();
  mockDb.runSync("INSERT INTO routine (name) VALUES ('Pierna')");
  await screen.unmount();
  await open('/routines');
  expect(screen.getAllByTestId('lit-panel')).toHaveLength(1);
  expect(screen.getByRole('button', { name: /^Te toca/ })).toHaveTextContent(/Torso/);
});

test('R-19: a workout without a routine takes exercises on the way', async () => {
  await open();
  await press('button', 'Entrenamiento libre');
  expect(visible('Elige qué vas a entrenar')).toBe(true);
  await press('button', 'Añadir ejercicios');
  await write('Buscar ejercicio', 'Plancha lateral');
  await press('checkbox', /^Plancha lateral/);
  await press('button', 'Añadir 1 ejercicio');
  expect(visible('30 a 45 segundos por lado · descanso 1:30')).toBe(true);
  await press('button', 'Agregar serie');
  expect(box(4)).toBeTruthy();
});

describe('backup', () => {
  const work = () => act(async () => jest.advanceTimersByTime(100));

  beforeEach(async () => {
    jest.setSystemTime(new Date(2026, 11, 26, 18));
    await createTorso();
    await screen.unmount();
    await open();
    await press('button', 'Ajustes');
  });

  test('R-32, R-33: what was exported comes back', async () => {
    expect(visible('Último archivo creado: nunca')).toBe(true);
    await press('button', /^Exportar todo/);
    expect(visible('Creando el archivo…')).toBe(true);
    await press('button', /^Exportar todo/);
    await work();
    expect(mockShare.mock.calls).toEqual([['cache/gymapp-2026-12-26.json']]);
    expect(visible('Último archivo creado: 26 dic')).toBe(true);

    const exercises = mockDb.getAllSync('SELECT id FROM exercise').length;
    mockDb.runSync('INSERT INTO plate (weight_kg, count) VALUES (5, 2)');
    mockDb.runSync("INSERT INTO exercise VALUES (999, 'Mío', 'chest', 'reps', 0, 'none')");
    mockDb.runSync("UPDATE routine SET name = 'Otra'");
    await press('button', /^Importar una copia/);
    expect(alert).toHaveBeenCalledWith(
      '¿Reemplazar todo lo que hay en la app?',
      `La copia del 26 dic tiene 1 rutina, 0 entrenamientos y ${exercises} ejercicios. Se pierde lo que hay ahora: 1 rutina, 0 entrenamientos y ${exercises + 1} ejercicios. También se pierden tus discos, porque la copia no los tiene. No se puede deshacer.`,
      expect.anything(),
    );
    await answer('Reemplazar');
    expect(visible('Importando…')).toBe(true);
    await work();
    expect(alert.mock.lastCall?.[0]).toBe('Copia importada');
    await press('button', 'Volver');
    expect(visible('Torso')).toBe(true);
    expect(visible('Otra')).toBe(false);
  });

  test.each([
    ['R-33', 'hola', 'Este archivo no es una copia de GymApp o está dañado. No ha cambiado nada en la app.'],
    ['R-34', '{"app":"gymapp","version":99}', 'La copia es de una versión más nueva. Actualiza la app y prueba otra vez. No ha cambiado nada en la app.'],
  ])('%s: a file that is not valid says why', async (_, content, detail) => {
    mockFile = content;
    await press('button', /^Importar una copia/);
    expect(alert).toHaveBeenCalledTimes(1);
    expect(alert).toHaveBeenCalledWith('No se pudo importar la copia', detail, expect.anything());
  });

  test('R-33: picking no file does nothing', async () => {
    await press('button', /^Importar una copia/);
    expect(alert).not.toHaveBeenCalled();
  });

  test('R-32: a file that cannot be created says so', async () => {
    const log = jest.spyOn(console, 'error').mockImplementation(() => {});
    mockShare.mockRejectedValue(new Error('no app'));
    await press('button', /^Exportar todo/);
    await work();
    expect(alert.mock.lastCall?.[0]).toBe('No se pudo crear el archivo');
    expect(visible('Último archivo creado: nunca')).toBe(true);
    log.mockRestore();
  });
});

describe('settings', () => {
  const choose = async (url: string, option: string) => {
    await open(url);
    await press('radio', option);
    await screen.unmount();
  };

  test('R-35: a set is recorded in pounds, and kilograms come back as they were', async () => {
    await createTorso();
    await screen.unmount();
    mockDb.runSync('UPDATE routine_exercise SET weight_kg = 5.5');
    await choose('/settings/unit', 'Libras (lb)');

    await open('/routine/1');
    expect(visible('12,13 lb')).toBe(true);
    await press('button', 'Empezar');
    await press('button', 'Peso, 12,13 lb');
    await press('button', 'Guardar serie');
    await press('button', 'Peso, 12,13 lb');
    for (const key of ['4', '5']) await press('button', key);
    await press('button', 'Guardar serie');
    expect(visible('45 × 8')).toBe(true);
    await screen.unmount();

    const weights = mockDb.getAllSync<{ weight_kg: number }>(
      'SELECT weight_kg FROM workout_set WHERE done_at IS NOT NULL ORDER BY position',
    );
    expect(weights[0].weight_kg).toBe(5.5);
    expect(weights[1].weight_kg).toBeCloseTo(20.41, 2);
    await choose('/settings/unit', 'Kilogramos (kg)');
    await open('/workout/1');
    expect(visible('5,5 × 8')).toBe(true);
    expect(visible('20,41 × 8')).toBe(true);
  });

  test('R-36: new exercises get the rest that was chosen, in routines and workouts', async () => {
    await createTorso();
    await screen.unmount();
    await choose('/settings/rest', '2:00');
    await open('/routine/1/add');
    await write('Buscar ejercicio', 'Dominadas');
    await press('checkbox', /^Dominadas/);
    await press('button', 'Añadir 1 ejercicio');
    await screen.unmount();
    const rests = (table: string) =>
      mockDb
        .getAllSync<{ rest_seconds: number }>(`SELECT rest_seconds FROM ${table} ORDER BY position`)
        .map((row) => row.rest_seconds);
    expect(rests('routine_exercise')).toEqual([90, 90, 120]);

    await open('/');
    await press('button', 'Entrenamiento libre');
    await press('button', 'Añadir ejercicios');
    await press('checkbox', /^Aperturas/);
    await press('button', 'Añadir 1 ejercicio');
    expect(rests('workout_exercise')).toEqual([120]);
  });

  test('R-37: the theme is applied when it is chosen and when the app opens', async () => {
    const apply = jest.spyOn(Appearance, 'setColorScheme').mockImplementation(() => {});
    await open('/settings');
    expect(apply).toHaveBeenLastCalledWith('auto');
    await press('button', /^Tema/);
    await press('radio', 'Oscuro');
    expect(apply).toHaveBeenLastCalledWith('dark');
    await press('button', 'Volver');
    expect(visible('Oscuro')).toBe(true);
    await screen.unmount();
    apply.mockClear();
    await open();
    expect(apply).toHaveBeenCalledWith('dark');
    // The phone of the tests is light and has not changed.
    expect(screen.getByText('Aún no tienes rutinas')).toHaveStyle({ color: palettes.dark.ink });
    apply.mockRestore();
  });
});

describe('plates', () => {
  const addPlates = async (weight: string, count: string) => {
    await press('button', 'Añadir discos');
    for (const key of weight) await press('button', key === ',' ? 'Coma decimal' : key);
    await press('button', /^Cuántos tienes/);
    for (const key of count) await press('button', key);
    await press('button', 'Guardar');
  };

  test('R-38: plates are added, and not twice', async () => {
    await open('/settings');
    expect(visible('Aún no has añadido ninguno')).toBe(true);
    await press('button', /^Mis discos/);
    await addPlates('1,25', '4');
    expect(visible('1,25 kg')).toBe(true);
    expect(visible('4 discos')).toBe(true);
    await addPlates('1,25', '2');
    expect(visible('Ya tienes discos de ese peso')).toBe(true);
    await press('button', 'Volver');
    await press('button', /^La barra/);
    for (const key of '20') await press('button', key);
    await press('button', 'Guardar');
    expect(visible('20 kg')).toBe(true);
    await press('button', /^1,25 kg/);
    await press('button', 'Quitar estos discos');
    expect(visible('1,25 kg')).toBe(false);
  });

  test('R-39: a set shows its plates while the weight is typed', async () => {
    await createTorso();
    await screen.unmount();
    mockDb.execSync('INSERT INTO plate (weight_kg, count) VALUES (1.25, 4), (1.5, 4)');
    await open('/routine/1');
    await press('button', 'Empezar');
    await press('button', 'Peso, sin peso');
    // "Pullover" is done with one dumbbell.
    expect(visible(/Discos por lado/)).toBe(false);
    for (const key of ['5', 'Coma decimal', '5']) await press('button', key);
    expect(visible('Discos por lado: 1,5 + 1,25')).toBe(true);
    await press('button', 'Borrar');
    await press('button', '6');
    expect(visible('Con tus discos no sale ese peso. Lo más cerca: 5,5 o 6 kg')).toBe(true);
  });

  test('R-12, R-39: an exercise says that it takes no plates', async () => {
    await createTorso();
    const { id } = mockDb.getFirstSync<{ id: number }>(
      "SELECT id FROM exercise WHERE name = 'Pullover'",
    )!;
    await screen.unmount();
    mockDb.execSync('INSERT INTO plate (weight_kg, count) VALUES (1.25, 4)');
    await open(`/exercise/${id}/edit`);
    await press('button', 'No lleva');
    await press('button', 'Guardar');
    await screen.unmount();
    await open('/routine/1');
    await press('button', 'Empezar');
    await press('button', 'Peso, sin peso');
    await press('button', '5');
    expect(visible(/Discos por lado|Con tus discos/)).toBe(false);
  });
});
