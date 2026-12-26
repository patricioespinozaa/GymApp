import type { Exercise } from '@/features/exercises';
import { formatClock, formatNumber } from '@/shared/lib/format';

import type { GoalProblem } from '../domain/goal-entry';
import { countSets, estimateMinutes, type Goal, type RoutineExercise } from '../domain/routine';

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const text = {
  title: 'Rutinas',
  add: 'Nueva rutina',
  noneTitle: 'Aún no tienes rutinas',
  noneDetail: 'Crea una con los ejercicios que repites. Puedes tener todas las que quieras.',
  exercises: (n: number) => (n === 0 ? 'Sin ejercicios' : count(n, 'ejercicio', 'ejercicios')),

  name: 'Nombre',
  namePlaceholder: 'Por ejemplo, Torso',
  create: 'Crear rutina',
  noName: 'Escribe un nombre',

  edit: 'Editar',
  addExercises: 'Añadir ejercicios',
  emptyTitle: 'Falta elegir los ejercicios',
  emptyDetail: 'Puedes añadir varios a la vez y cambiar después el orden, las series y el peso.',

  editTitle: 'Editar rutina',
  saveName: 'Guardar nombre',
  up: (name: string) => `Subir ${name}`,
  down: (name: string) => `Bajar ${name}`,
  drop: (name: string) => `Quitar ${name}`,
  dropTitle: (name: string) => `¿Quitar «${name}» de la rutina?`,
  dropDetail: 'Se pierden sus series y su peso. El ejercicio sigue en tu biblioteca.',
  dropYes: 'Quitar',
  copy: 'Hacer una copia',
  copyName: (name: string) => `${name} (copia)`,
  remove: 'Eliminar rutina',
  removeTitle: (name: string) => `¿Eliminar «${name}»?`,
  removeDetail: 'No se puede deshacer. Los ejercicios siguen en tu biblioteca.',
  removeYes: 'Eliminar',
  cancel: 'Cancelar',

  choose: 'Elige los ejercicios',
  addChosen: (n: number) => `Añadir ${count(n, 'ejercicio', 'ejercicios')}`,

  sets: 'Series',
  weight: 'Peso',
  rest: 'Descanso',
  min: { reps: 'Reps mín.', seconds: 'Seg. mín.' },
  max: { reps: 'Reps máx.', seconds: 'Seg. máx.' },
  save: 'Guardar',
  problems: {
    sets: 'Escribe al menos 1 serie',
    min: 'Escribe al menos 1 en el mínimo',
    range: 'El máximo no puede ser menor que el mínimo',
  } satisfies Record<GoalProblem, string>,

  goneTitle: 'Esta rutina ya no existe',
  goneExerciseTitle: 'Este ejercicio ya no está en la rutina',
  back: 'Volver',
};

/** "3 × 8 a 12 por lado · descanso 2:00" */
export function goalText({ measure, perSide }: Exercise, goal: Goal): string {
  const range = goal.min === goal.max ? `${goal.min}` : `${goal.min} a ${goal.max}`;
  const unit = measure === 'seconds' ? ' s' : '';
  const side = perSide ? ' por lado' : '';
  const rest = goal.restSeconds ? `descanso ${formatClock(goal.restSeconds)}` : 'sin descanso';
  return `${goal.sets} × ${range}${unit}${side} · ${rest}`;
}

/** Nothing without extra weight. */
export function weightText({ weightKg }: Goal): string | undefined {
  return weightKg === null ? undefined : `${formatNumber(weightKg)} kg`;
}

/** "9 ejercicios · 28 series · cerca de 1 h 30" */
export function sizeText(exercises: RoutineExercise[]): string {
  const minutes = estimateMinutes(exercises);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const time = hours === 0 ? `${rest} min` : `${hours} h${rest ? ` ${rest}` : ''}`;
  const sets = count(countSets(exercises), 'serie', 'series');
  return `${text.exercises(exercises.length)} · ${sets} · cerca de ${time}`;
}
