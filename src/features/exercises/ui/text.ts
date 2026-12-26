import type { Load, Measure, Muscle } from '../domain/exercise';

export const muscleNames: Record<Muscle, string> = {
  chest: 'Pecho',
  back: 'Espalda',
  shoulders: 'Hombros',
  biceps: 'Bíceps',
  triceps: 'Tríceps',
  legs: 'Pierna',
  glutes: 'Glúteos',
  core: 'Core',
};

export const measureNames: Record<Measure, string> = { reps: 'Repeticiones', seconds: 'Segundos' };

export const loadNames: Record<Load, string> = {
  none: 'No lleva',
  bar: 'En una barra',
  one: 'En una mancuerna',
  two: 'En dos mancuernas',
};

export const text = {
  title: 'Ejercicios',
  search: 'Buscar ejercicio',
  all: 'Todos',
  add: 'Crear ejercicio',
  choose: 'Elige los ejercicios',
  addChosen: (n: number) => (n === 1 ? 'Añadir 1 ejercicio' : `Añadir ${n} ejercicios`),
  noneTitle: 'Ningún ejercicio coincide',
  noneDetail: 'Prueba con otra palabra o con otro grupo muscular.',
  addNamed: (name: string) => `Crear «${name}»`,

  newTitle: 'Nuevo ejercicio',
  editTitle: 'Editar ejercicio',
  name: 'Nombre',
  muscle: 'Grupo muscular',
  measure: 'Se mide en',
  measureInUse: (measure: string) =>
    `${measure}. No se puede cambiar porque ya lo usas.`,
  sides: 'Cómo se hace',
  bothSides: 'Los dos lados a la vez',
  perSide: 'Un lado y luego el otro',
  load: 'Discos que le pones',
  save: 'Guardar',
  problems: {
    empty: 'Escribe un nombre',
    taken: 'Ya tienes un ejercicio con ese nombre',
  },

  remove: 'Eliminar ejercicio',
  removeTitle: (name: string) => `¿Eliminar «${name}»?`,
  removeDetail: 'No se puede deshacer.',
  removeYes: 'Eliminar',
  cancel: 'Cancelar',
  inUseTitle: 'Está en una rutina',
  inUseDetail: (names: string[]) => `Quítalo antes de: ${names.join(', ')}.`,
  recordedTitle: 'Tiene series guardadas',
  recordedDetail: 'No se puede eliminar un ejercicio que está en tus entrenamientos.',
  ok: 'Entendido',

  goneTitle: 'Este ejercicio ya no existe',
  back: 'Volver',
};
