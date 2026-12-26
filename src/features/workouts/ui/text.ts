import { formatClock, formatMinutes } from '@/shared/lib/format';
import { formatWeight, type WeightUnit } from '@/shared/lib/weight';
import type { SetValue } from '@/shared/ui/current-set';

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
  settings: 'Ajustes',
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
  position: (exercise: number, total: number) => `Ejercicio ${exercise} de ${total}`,
  others: 'Los demás ejercicios',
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

  close: 'Listo',
  saved: (date: string) => `Guardado · ${date}`,
  duration: 'Duración',
  sets: 'Series',
  volume: 'Volumen',
  mark: 'Marca nueva',
  marks: 'Marcas nuevas',
  exercises: 'Ejercicios',

  removeWorkout: 'Eliminar entrenamiento',
  removeWorkoutTitle: '¿Eliminar este entrenamiento?',
  removeWorkoutDetail: 'Se pierden sus series y deja de contar en tu progreso. No se puede deshacer.',
  removeYes: 'Eliminar',

  history: 'Historial',
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  monthCount: (n: number) => count(n, 'entrenamiento', 'entrenamientos'),
  monthEmpty: 'Sin entrenamientos este mes',
  trainedOn: (days: number[]) =>
    days.length > 0 ? `Días entrenados: ${days.join(', ')}` : 'Ningún día entrenado',

  edit: 'Editar',
  bestWeight: 'Mejor peso',
  bestSet: 'Mejor serie',
  sessions: 'Sesiones',
  progressTitle: {
    reps: 'Más repeticiones por sesión',
    seconds: 'Más segundos por sesión',
  },
  weightProgressTitle: (unit: WeightUnit) => `Mejor peso por sesión (${unit})`,
  progressLabel: (title: string, first: string, last: string) => `${title}: ${first}, ${last}`,
  oneSession: 'La gráfica aparece desde la segunda sesión.',
  noSessionsTitle: 'Aún no lo has entrenado',
  noSessionsDetail: 'Aquí verás tu mejor peso y cada sesión después del primer entrenamiento.',
  goneExerciseTitle: 'Este ejercicio ya no existe',

  goneTitle: 'Este entrenamiento ya no existe',
  goneSetTitle: 'Esta serie ya no existe',
  back: 'Volver',
};

type Measure = WorkoutExercise['exercise']['measure'];

/** "5,5 × 10", "12 reps" without weight, "5 × 45 s" */
export function effortText(
  { weightKg, amount }: Effort,
  measure: Measure,
  unit: WeightUnit,
): string {
  if (measure === 'reps' && weightKg === null) return `${amount} reps`;
  const suffix = measure === 'seconds' ? ' s' : '';
  return `${weightKg === null ? '' : `${formatWeight(weightKg, unit)} × `}${amount}${suffix}`;
}

/** Weight and amount of the current set, with what the screen reader says of each. */
export function setValues(
  { weightKg, amount }: Effort,
  measure: Measure,
  unit: WeightUnit,
): [SetValue, SetValue] {
  const weight = weightKg === null ? '–' : formatWeight(weightKg, unit);
  return [
    { label: weightKg === null ? 'Peso, sin peso' : `Peso, ${weight} ${unit}`, text: weight, unit },
    measure === 'reps'
      ? { label: count(amount, 'repetición', 'repeticiones'), text: String(amount) }
      : { label: count(amount, 'segundo', 'segundos'), text: String(amount), unit: 's' },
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

/** What was done of an exercise: "Reps: 11, 10, 9", and the heaviest weight. */
export function doneText(
  sets: Effort[],
  measure: Measure,
  unit: WeightUnit,
): { detail: string; value?: string } {
  const amounts = sets.map((set) => set.amount).join(', ');
  const heaviest = bestOf(sets)?.weightKg ?? null;
  return {
    detail: `${measure === 'reps' ? 'Reps' : 'Segundos'}: ${amounts}`,
    value: heaviest === null ? undefined : `${formatWeight(heaviest, unit)} ${unit}`,
  };
}

/** "Martes · 28 series · 1 h 31" */
export function workoutFacts(date: string, sets: number, start: number, end: number): string {
  return `${date} · ${setCount(sets)} · ${formatMinutes(minutesBetween(start, end))}`;
}
