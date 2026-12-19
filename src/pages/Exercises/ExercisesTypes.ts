import type { MuscleKey } from '../../components/MuscleMap';

export type ExerciseEquipment =
  | 'barbell'
  | 'dumbbell'
  | 'machine'
  | 'cable'
  | 'bodyweight'
  | 'kettlebell'
  | 'band'
  | 'other';

export type ExerciseMetricType =
  | 'weight_reps'
  | 'bodyweight_reps'
  | 'duration'
  | 'distance_duration';

export type ExerciseMovementCategory =
  | 'push'
  | 'pull'
  | 'legs'
  | 'core'
  | 'cardio';

export interface Exercise {
  id: string;
  name: string;
  primaryMuscle: MuscleKey;
  secondaryMuscles: MuscleKey[];
  equipment: ExerciseEquipment;
  metricType: ExerciseMetricType;
  category: ExerciseMovementCategory;
  instructions: string | null;
  isCustom: boolean;
  createdByUserId: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateExercisePayload {
  name: string;
  primaryMuscle: MuscleKey;
  secondaryMuscles: MuscleKey[];
  equipment: ExerciseEquipment;
  metricType: ExerciseMetricType;
  category: ExerciseMovementCategory;
  instructions: string;
}

export const MUSCLE_FILTER_ORDER: MuscleKey[] = [
  'pecho',
  'dorsales',
  'hombros',
  'cuadriceps',
  'isquios',
  'gluteos',
  'biceps',
  'triceps',
  'trapecio',
  'abdomen',
  'gemelos',
  'lumbares',
  'antebrazos',
  'oblicuos',
];

export const EQUIPMENT_LABELS: Record<ExerciseEquipment, string> = {
  barbell: 'Barra',
  dumbbell: 'Mancuernas',
  machine: 'Máquina',
  cable: 'Polea',
  bodyweight: 'Peso corporal',
  kettlebell: 'Pesa rusa',
  band: 'Banda',
  other: 'Otro',
};

export const CATEGORY_LABELS: Record<ExerciseMovementCategory, string> = {
  push: 'Empuje',
  pull: 'Tirón',
  legs: 'Pierna',
  core: 'Core',
  cardio: 'Cardio',
};

export const METRIC_TYPE_LABELS: Record<ExerciseMetricType, string> = {
  weight_reps: 'Peso × repeticiones',
  bodyweight_reps: 'Peso corporal × reps',
  duration: 'Por tiempo',
  distance_duration: 'Distancia y tiempo',
};

export const EQUIPMENT_OPTIONS: ExerciseEquipment[] = [
  'barbell',
  'dumbbell',
  'machine',
  'cable',
  'bodyweight',
  'kettlebell',
  'band',
  'other',
];

export const CATEGORY_OPTIONS: ExerciseMovementCategory[] = [
  'push',
  'pull',
  'legs',
  'core',
  'cardio',
];

export const METRIC_TYPE_OPTIONS: ExerciseMetricType[] = [
  'weight_reps',
  'bodyweight_reps',
  'duration',
  'distance_duration',
];

