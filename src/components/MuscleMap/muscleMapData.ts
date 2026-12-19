export type MuscleKey =
  | 'pecho'
  | 'hombros'
  | 'triceps'
  | 'biceps'
  | 'dorsales'
  | 'trapecio'
  | 'abdomen'
  | 'cuadriceps'
  | 'isquios'
  | 'gluteos'
  | 'gemelos'
  | 'lumbares'
  | 'antebrazos'
  | 'oblicuos';

export const MUSCLE_LABELS: Record<MuscleKey, string> = {
  pecho: 'Pecho',
  hombros: 'Hombros',
  triceps: 'Tríceps',
  biceps: 'Bíceps',
  dorsales: 'Dorsales',
  trapecio: 'Trapecio',
  abdomen: 'Abdomen',
  cuadriceps: 'Cuádriceps',
  isquios: 'Isquiotibiales',
  gluteos: 'Glúteos',
  gemelos: 'Gemelos',
  lumbares: 'Lumbares',
  antebrazos: 'Antebrazos',
  oblicuos: 'Oblicuos',
};

export const DEMO_MUSCLE_SETS: Record<MuscleKey, number> = {
  pecho: 14,
  hombros: 11,
  triceps: 9,
  biceps: 6,
  dorsales: 12,
  trapecio: 5,
  abdomen: 3,
  cuadriceps: 16,
  isquios: 10,
  gluteos: 12,
  gemelos: 4,
  lumbares: 2,
  antebrazos: 2,
  oblicuos: 1,
};

export const ZERO_MUSCLE_SETS: Record<MuscleKey, number> = {
  pecho: 0,
  hombros: 0,
  triceps: 0,
  biceps: 0,
  dorsales: 0,
  trapecio: 0,
  abdomen: 0,
  cuadriceps: 0,
  isquios: 0,
  gluteos: 0,
  gemelos: 0,
  lumbares: 0,
  antebrazos: 0,
  oblicuos: 0,
};

export interface MuscleLevelMeta {
  color: string;
  label: string;
  badgeBg: string;
  badgeText: string;
}

export function getMuscleLevelMeta(sets: number, dark = false): MuscleLevelMeta {
  if (sets <= 4) {
    return {
      color: dark ? '#3A3A3C' : '#E5E5EA',
      label: sets === 0 ? 'Sin registro' : 'Poco',
      badgeBg: dark ? '#2C2C2E' : '#F2F2F7',
      badgeText: dark ? '#A1A1A6' : '#6E6E73',
    };
  }
  if (sets <= 9) {
    return {
      color: dark ? '#64D2FF' : '#5AC8FA',
      label: 'Medio',
      badgeBg: dark ? 'rgba(100, 210, 255, 0.16)' : 'rgba(90, 200, 250, 0.18)',
      badgeText: dark ? '#64D2FF' : '#0071E3',
    };
  }
  if (sets <= 20) {
    return {
      color: dark ? '#30D158' : '#34C759',
      label: 'Óptimo',
      badgeBg: dark ? 'rgba(48, 209, 88, 0.16)' : 'rgba(52, 199, 89, 0.14)',
      badgeText: dark ? '#30D158' : '#1E8E3E',
    };
  }
  return {
    color: dark ? '#FF9F0A' : '#FF9500',
    label: 'Alto',
    badgeBg: dark ? 'rgba(255, 159, 10, 0.18)' : 'rgba(255, 149, 0, 0.14)',
    badgeText: dark ? '#FF9F0A' : '#C96A00',
  };
}

