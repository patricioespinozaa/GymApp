import type { Implement, PlateProblem } from '../domain/plates';

export const text = {
  title: 'Mis discos',
  detail:
    'Al anotar una serie verás qué discos poner en cada lado. En cada ejercicio eliges si los lleva.',
  none: 'Aún no has añadido ninguno',
  count: (n: number) => (n === 1 ? '1 disco' : `${n} discos`),
  add: 'Añadir discos',
  emptySection: 'Sin discos pesan',
  notCounted: 'No se cuenta',

  newTitle: 'Añadir discos',
  editTitle: 'Editar discos',
  weight: 'Cada uno pesa',
  howMany: 'Cuántos tienes',
  save: 'Guardar',
  remove: 'Quitar estos discos',
  problems: {
    weight: 'Escribe cuánto pesa cada disco',
    count: 'Escribe cuántos tienes',
    taken: 'Ya tienes discos de ese peso',
  } satisfies Record<PlateProblem, string>,
  goneTitle: 'Estos discos ya no están en la lista',
  back: 'Volver',

  emptyWeight: 'Peso sin discos',
  emptyDetail: 'Si anotas solo el peso de los discos, déjalo en 0.',

  /** `closest` has one or two weights, or none. */
  unreachable: (closest: string[], unit: string) =>
    closest.length > 0
      ? `Con tus discos no sale ese peso. Lo más cerca: ${closest.join(' o ')} ${unit}`
      : 'Con tus discos no sale ese peso',
};

export const implementNames: Record<Implement, string> = {
  bar: 'La barra',
  dumbbell: 'Cada mancuerna',
};
