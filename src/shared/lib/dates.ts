const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

/** Days of a week that starts on Monday. */
export const WEEK_DAYS = [...DAYS.slice(1), DAYS[0]];

const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

/** First moment of the day of `time`, `days` later. Both in milliseconds. */
export function dayStart(time: number, days = 0): number {
  const date = new Date(time);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days).getTime();
}

/** Position in a week that starts on Monday: 0 to 6. */
export function dayIndex(time: number): number {
  return (new Date(time).getDay() + 6) % 7;
}

/** First moment of the Monday of that week. */
export function weekStart(time: number): number {
  return dayStart(time, -dayIndex(time));
}

/** "Jueves 31 de diciembre" */
export function longDate(time: number): string {
  const date = new Date(time);
  return `${capital(DAYS[date.getDay()])} ${date.getDate()} de ${MONTHS[date.getMonth()]}`;
}

/** First moment of the month of `time`, `months` later. */
export function monthStart(time: number, months = 0): number {
  const date = new Date(time);
  return new Date(date.getFullYear(), date.getMonth() + months).getTime();
}

/** First moment of each day of the month of `time`. */
export function monthDays(time: number): number[] {
  const first = monthStart(time);
  const count = new Date(monthStart(time, 1) - 1).getDate();
  return Array.from({ length: count }, (_, day) => dayStart(first, day));
}

/** "Diciembre 2026" */
export function monthName(time: number): string {
  const date = new Date(time);
  return `${capital(MONTHS[date.getMonth()])} ${date.getFullYear()}`;
}

/** "Jueves 31", for a month that is known. */
export function dayName(time: number): string {
  const date = new Date(time);
  return `${capital(DAYS[date.getDay()])} ${date.getDate()}`;
}

/** "31 dic", with the year if it is not the one of `now`: "31 dic 2025". */
export function shortDate(time: number, now: number): string {
  const [date, year] = [new Date(time), new Date(now).getFullYear()];
  const day = `${date.getDate()} ${MONTHS[date.getMonth()].slice(0, 3)}`;
  return date.getFullYear() === year ? day : `${day} ${date.getFullYear()}`;
}

/** "Hoy", "Ayer", "Martes" for the last week, and then "25 de diciembre". */
export function recentDate(time: number, now: number): string {
  if (time >= dayStart(now)) return 'Hoy';
  if (time >= dayStart(now, -1)) return 'Ayer';
  const date = new Date(time);
  if (time >= dayStart(now, -6)) return capital(DAYS[date.getDay()]);
  return `${date.getDate()} de ${MONTHS[date.getMonth()]}`;
}
