import type { Database } from '../database';

const schema = `
  CREATE TABLE exercise (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    muscle TEXT NOT NULL,
    measure TEXT NOT NULL CHECK (measure IN ('reps', 'seconds')),
    per_side INTEGER NOT NULL
  );
  CREATE TABLE routine (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
  );
  CREATE TABLE routine_exercise (
    id INTEGER PRIMARY KEY,
    routine_id INTEGER NOT NULL REFERENCES routine ON DELETE CASCADE,
    exercise_id INTEGER NOT NULL REFERENCES exercise ON DELETE RESTRICT,
    position INTEGER NOT NULL,
    sets INTEGER NOT NULL,
    goal_min INTEGER NOT NULL,
    goal_max INTEGER NOT NULL,
    weight_kg REAL,
    rest_seconds INTEGER NOT NULL
  );
  CREATE INDEX routine_exercise_by_routine ON routine_exercise (routine_id, position);
  CREATE INDEX routine_exercise_by_exercise ON routine_exercise (exercise_id);
`;

/** Names by muscle. "/" marks one side at a time and "s" at the end, measured in seconds. */
const starters: Record<string, string[]> = {
  chest: [
    'Press de banca con barra',
    'Press de banca con mancuernas',
    'Press inclinado con barra',
    'Press inclinado con mancuernas',
    'Press en máquina',
    'Aperturas',
    'Cruce de poleas',
    'Flexiones',
    'Fondos en paralelas',
  ],
  back: [
    'Dominadas',
    'Jalón al pecho',
    'Remo con barra',
    'Remo a una mano/',
    'Remo sentado en polea',
    'Pullover',
    'Peso muerto',
    'Hiperextensiones',
    'Encogimientos',
  ],
  shoulders: [
    'Press militar con barra',
    'Press de hombros con mancuernas',
    'Elevaciones laterales',
    'Elevaciones frontales',
    'Pájaros',
    'Face pull',
  ],
  biceps: [
    'Curl con barra',
    'Curl con mancuernas',
    'Curl martillo',
    'Curl concentrado/',
    'Curl en polea',
  ],
  triceps: [
    'Copa de tríceps',
    'Extensión de tríceps en polea',
    'Press francés',
    'Patada de tríceps/',
    'Fondos en banco',
  ],
  legs: [
    'Sentadilla con barra',
    'Sentadilla goblet',
    'Sentadilla búlgara/',
    'Zancadas/',
    'Prensa de piernas',
    'Extensión de cuádriceps',
    'Curl femoral',
    'Peso muerto rumano',
    'Elevación de talones',
  ],
  glutes: ['Hip thrust', 'Puente de glúteos', 'Patada de glúteo/', 'Abducción de cadera'],
  core: [
    'Plancha s',
    'Plancha lateral/ s',
    'Crunch',
    'Elevación de piernas',
    'Dead bug',
    'Rueda abdominal',
    'Giro ruso',
  ],
};

export function exercisesAndRoutines(db: Database): void {
  db.execSync(schema);
  for (const [muscle, entries] of Object.entries(starters)) {
    for (const entry of entries) {
      db.runSync(
        'INSERT INTO exercise (name, muscle, measure, per_side) VALUES (?, ?, ?, ?)',
        entry.replace(/\/?( s)?$/, ''),
        muscle,
        entry.endsWith(' s') ? 'seconds' : 'reps',
        entry.includes('/') ? 1 : 0,
      );
    }
  }
}
