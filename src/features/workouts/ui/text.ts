import { formatClock, formatMinutes, formatNumber } from '@/shared/lib/format';

import {
  bestOf,
  minutesBetween,
  type Effort,
  type WorkoutExercise,
} from '../domain/workout';

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const setCount = (n: number) => count(n, 'serie', 'series');

export const text = {
  free: 'Entrenamiento libre',
  start: 'Empezar',
  resume: 'Seguir entrenando',

  today: 'Hoy',
  active: 'En curso',
  next: 'Te toca',
  noneTitle: 'Aún no tienes rutinas',
  noneDetail: 'Crea una con los ejercicios que repites, o entrena sin ella y elige sobre la marcha.',
  createRoutine: 'Crear rutina',
  week: 'Esta semana',
  weekCount: (n: number) => (n === 0 ? 'Sin entrenamientos' : count(n, 'entrenamiento', 'entrenamientos')),
  weekDays: (days: string[]) => (days.length > 0 ? `Entrenaste ${days.join(', ')}` : ''),
  recent: 'Lo último',

  finish: 'Terminar',
  progress: (minutes: number, done: number, total: number) =>
    `${formatMinutes(minutes)} · ${done} de ${setCount(total)}`,
  entryProgress: (done: number, total: number) => `${done} de ${setCount(total)}`,
  columns: { reps: ['kg', 'Reps'], seconds: ['kg', 'Seg.'] } as Record<
    'reps' | 'seconds',
    [string, string]
  >,
  addSet: 'Agregar serie',
  removeEntry: 'Quitar ejercicio',
  removeEntryTitle: (name: string) => `¿Quitar «${name}» del entrenamiento?`,
  removeEntryDetail: 'Se pierden las series que ya marcaste en él.',
  remove: 'Quitar',
  addExercises: 'Añadir ejercicios',
  emptyTitle: 'Elige qué vas a entrenar',
  emptyDetail: 'Cada ejercicio llega con lo que hiciste la última vez.',
  cancel: 'Cancelar',
  leftTitle: (n: number) => (n === 1 ? 'Queda 1 serie sin marcar' : `Quedan ${n} series sin marcar`),
  leftDetail: 'Si terminas ahora, no se guardan.',
  nothingTitle: 'No has marcado ninguna serie',
  nothingDetail: 'No hay nada que guardar de este entrenamiento.',
  discard: 'Descartar entrenamiento',
  discardTitle: '¿Descartar este entrenamiento?',
  discardDetail: 'Se pierden todas sus series. No se puede deshacer.',
  discardYes: 'Descartar',

  setTitle: (set: number, total: number) => `Serie ${set} de ${total}`,
  weight: 'Peso',
  amount: { reps: 'Reps', seconds: 'Segundos' },
  lastTime: (effort: string) => `La vez anterior: ${effort}`,
  saveSet: 'Guardar serie',
  removeSet: 'Quitar serie',
  removeSetTitle: '¿Quitar esta serie?',
  removeSetDetail: 'Ya está guardada. No se puede deshacer.',
  noAmount: { reps: 'Escribe las repeticiones', seconds: 'Escribe los segundos' },

  saved: (date: string) => `Guardado · ${date}`,
  duration: 'Duración',
  sets: 'Series',
  volume: 'Volumen',
  mark: 'Marca nueva',
  exercises: 'Ejercicios',

  goneTitle: 'Este entrenamiento ya no existe',
  goneSetTitle: 'Esta serie ya no existe',
  back: 'Volver',
};

type Measure = WorkoutExercise['exercise']['measure'];

/** "5,5 × 10", "12" without weight, "5 × 45 s" */
export function effortText({ weightKg, amount }: Effort, measure: Measure): string {
  const unit = measure === 'seconds' ? ' s' : '';
  return `${weightKg === null ? '' : `${formatNumber(weightKg)} × `}${amount}${unit}`;
}

/** What the screen reader says of each value of a set. */
export function valueLabels({ weightKg, amount }: Effort, measure: Measure): [string, string] {
  return [
    weightKg === null ? 'Peso, sin peso' : `Peso, ${formatNumber(weightKg)} kg`,
    measure === 'reps' ? count(amount, 'repetición', 'repeticiones') : count(amount, 'segundo', 'segundos'),
  ];
}

/** "8 a 12 repeticiones por lado · descanso 2:00" */
export function entryGoalText({ exercise, goalMin, goalMax, restSeconds }: WorkoutExercise): string {
  const range = goalMin === goalMax ? `${goalMin}` : `${goalMin} a ${goalMax}`;
  const unit = exercise.measure === 'reps' ? 'repeticiones' : 'segundos';
  const side = exercise.perSide ? ' por lado' : '';
  const rest = restSeconds ? `descanso ${formatClock(restSeconds)}` : 'sin descanso';
  return `${range} ${unit}${side} · ${rest}`;
}

/** Marked sets of an exercise: "Reps: 11, 10, 9", and the heaviest weight. */
export function doneText({ exercise, sets }: WorkoutExercise): { detail: string; value?: string } {
  const amounts = sets.map((set) => set.amount).join(', ');
  const heaviest = bestOf(sets)?.weightKg ?? null;
  return {
    detail: `${exercise.measure === 'reps' ? 'Reps' : 'Segundos'}: ${amounts}`,
    value: heaviest === null ? undefined : `${formatNumber(heaviest)} kg`,
  };
}

/** "Martes · 28 series · 1 h 31" */
export function workoutFacts(date: string, sets: number, start: number, end: number): string {
  return `${date} · ${setCount(sets)} · ${formatMinutes(minutesBetween(start, end))}`;
}
