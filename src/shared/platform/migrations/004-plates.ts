import type { Database } from '../database';

/** What the exercises of the starting library are loaded on. The rest take no plates. */
const loads = {
  bar: [
    'Press de banca con barra',
    'Press inclinado con barra',
    'Remo con barra',
    'Peso muerto',
    'Press militar con barra',
    'Curl con barra',
    'Press francés',
    'Sentadilla con barra',
    'Peso muerto rumano',
    'Hip thrust',
  ],
  one: [
    'Remo a una mano',
    'Pullover',
    'Curl concentrado',
    'Copa de tríceps',
    'Patada de tríceps',
    'Sentadilla goblet',
  ],
  two: [
    'Press de banca con mancuernas',
    'Press inclinado con mancuernas',
    'Aperturas',
    'Encogimientos',
    'Press de hombros con mancuernas',
    'Elevaciones laterales',
    'Elevaciones frontales',
    'Pájaros',
    'Curl con mancuernas',
    'Curl martillo',
    'Sentadilla búlgara',
    'Zancadas',
  ],
};

/**
 * `load` is what the plates go on: a bar, one dumbbell or two. `empty_weight` is what the bar
 * and the dumbbell weigh without plates, and has no row if the user does not count it.
 */
export function plates(db: Database): void {
  db.execSync(`
    ALTER TABLE exercise ADD COLUMN load TEXT NOT NULL DEFAULT 'none'
      CHECK (load IN ('none', 'bar', 'one', 'two'));
    CREATE TABLE plate (
      id INTEGER PRIMARY KEY,
      weight_kg REAL NOT NULL,
      count INTEGER NOT NULL
    );
    CREATE TABLE empty_weight (
      kind TEXT PRIMARY KEY CHECK (kind IN ('bar', 'dumbbell')),
      weight_kg REAL NOT NULL
    );
  `);
  for (const [load, names] of Object.entries(loads)) {
    for (const name of names) db.runSync('UPDATE exercise SET load = ? WHERE name = ?', load, name);
  }
}
