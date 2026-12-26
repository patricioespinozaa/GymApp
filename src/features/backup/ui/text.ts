import type { BackupProblem, Contents } from '../domain/backup';

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const contents = ({ routines, workouts, exercises }: Contents) =>
  [
    count(routines, 'rutina', 'rutinas'),
    count(workouts, 'entrenamiento', 'entrenamientos'),
  ].join(', ') + ` y ${count(exercises, 'ejercicio', 'ejercicios')}`;

const platesLost = (file: Contents, now: Contents) => {
  if (now.plates === 0) return '';
  return file.plates === 0
    ? ' También se pierden tus discos, porque la copia no los tiene.'
    : ' Tus discos se cambian por los de la copia.';
};

const nothingChanged = 'No ha cambiado nada en la app.';

export const text = {
  backup: 'Copia de seguridad',
  detail:
    'Tus datos viven solo en este teléfono. Crea un archivo con todo y guárdalo donde quieras, para no perderlos si cambias de teléfono.',
  export: 'Exportar todo',
  last: (date: string | null) => `Último archivo creado: ${date ?? 'nunca'}`,
  share: 'Guardar o enviar la copia',
  exporting: 'Creando el archivo…',
  import: 'Importar una copia',
  importing: 'Importando…',
  importDetail: 'Reemplaza lo que hay en la app',

  exportFailed: 'No se pudo crear el archivo',
  exportFailedDetail: 'Comprueba que el teléfono tiene espacio libre y prueba otra vez.',
  importFailed: 'No se pudo importar la copia',
  importFailedDetail: `Puede que el archivo esté dañado. ${nothingChanged}`,
  problems: {
    other: `Este archivo no es una copia de GymApp o está dañado. ${nothingChanged}`,
    newer: `La copia es de una versión más nueva. Actualiza la app y prueba otra vez. ${nothingChanged}`,
  } satisfies Record<BackupProblem, string>,

  confirm: '¿Reemplazar todo lo que hay en la app?',
  confirmDetail: (date: string, file: Contents, now: Contents) =>
    `La copia del ${date} tiene ${contents(file)}. Se pierde lo que hay ahora: ${contents(now)}.${platesLost(file, now)} No se puede deshacer.`,
  cancel: 'Cancelar',
  replace: 'Reemplazar',
  imported: 'Copia importada',
  importedDetail: (file: Contents) => `Ya tienes ${contents(file)}.`,
  ok: 'Entendido',
};
