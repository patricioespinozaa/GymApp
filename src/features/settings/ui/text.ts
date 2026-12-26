import { formatClock } from '@/shared/lib/format';
import type { Settings } from '@/shared/platform/settings';

interface SettingText<Value> {
  title: string;
  /** What changes and what does not. */
  detail: string;
  option: (value: Value) => string;
}

const units = { kg: 'Kilogramos (kg)', lb: 'Libras (lb)' };
const themes = { auto: 'Como el teléfono', light: 'Claro', dark: 'Oscuro' };

export const text = {
  title: 'Ajustes',
  training: 'Entrenamiento',
};

export const settingTexts: { [Name in keyof Settings]: SettingText<Settings[Name]> } = {
  weightUnit: {
    title: 'Unidad de peso',
    detail: 'Lo que ya anotaste sigue pesando lo mismo. Solo cambia cómo se muestra.',
    option: (unit) => units[unit],
  },
  restSeconds: {
    title: 'Descanso entre series',
    detail:
      'Para los ejercicios que añadas desde ahora. Los que ya están en una rutina se cambian en ella.',
    option: (seconds) => (seconds === 0 ? 'Sin descanso' : formatClock(seconds)),
  },
  theme: {
    title: 'Tema',
    detail: 'Los colores de la app.',
    option: (theme) => themes[theme],
  },
};
