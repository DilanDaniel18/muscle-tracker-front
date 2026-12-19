import type { KeyboardEvent } from 'react';
import {
  MUSCLE_LABELS,
  getMuscleLevelMeta,
  type MuscleKey,
} from './muscleMapData';

export interface MuscleMapProps {
  setsByMuscle: Record<MuscleKey, number>;
  selectedMuscle?: MuscleKey;
  onSelectMuscle?: (muscle: MuscleKey) => void;
  dark?: boolean;
  svgWidth?: number;
  className?: string;
}

export function MuscleMap({
  setsByMuscle,
  selectedMuscle,
  onSelectMuscle,
  dark = false,
  svgWidth = 160,
  className = '',
}: MuscleMapProps) {
  const silhouette = dark ? '#48484A' : '#D1D1D6';
  const strokeColor = dark ? '#FFFFFF' : '#1D1D1F';
  const labelColor = dark ? '#A1A1A6' : '#6E6E73';
  const interactive = Boolean(onSelectMuscle);

  const getFill = (muscle: MuscleKey) =>
    getMuscleLevelMeta(setsByMuscle[muscle] ?? 0, dark).color;

  const getInteractiveProps = (muscle: MuscleKey) => {
    const isSelected = selectedMuscle === muscle;
    const style = {
      cursor: interactive ? 'pointer' : 'default',
      transition: 'fill 240ms ease, stroke 180ms ease, opacity 180ms ease',
      stroke: isSelected ? strokeColor : 'none',
      strokeWidth: isSelected ? 1.8 : 0,
    };

    if (!onSelectMuscle) {
      return { style };
    }

    return {
      style,
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': `${MUSCLE_LABELS[muscle]}: ${setsByMuscle[muscle] ?? 0} series`,
      'aria-pressed': isSelected,
      onClick: () => onSelectMuscle(muscle),
      onKeyDown: (e: KeyboardEvent<SVGElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectMuscle(muscle);
        }
      },
    };
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-10 sm:gap-16 ${className}`}
    >
      <div className="flex flex-col items-center gap-3">
        <svg
          width={svgWidth}
          viewBox="0 0 120 260"
          aria-label="Mapa muscular vista frontal"
        >
          <ellipse cx="60" cy="21" rx="12" ry="15" fill={silhouette} />
          <rect x="54" y="34" width="12" height="10" rx="4" fill={silhouette} />
          <ellipse cx="14" cy="138" rx="6" ry="9" fill={silhouette} />
          <ellipse cx="106" cy="138" rx="6" ry="9" fill={silhouette} />
          <ellipse cx="44" cy="248" rx="9" ry="5" fill={silhouette} />
          <ellipse cx="76" cy="248" rx="9" ry="5" fill={silhouette} />

          <ellipse
            cx="31"
            cy="56"
            rx="12"
            ry="10"
            fill={getFill('hombros')}
            {...getInteractiveProps('hombros')}
          />
          <ellipse
            cx="89"
            cy="56"
            rx="12"
            ry="10"
            fill={getFill('hombros')}
            {...getInteractiveProps('hombros')}
          />
          <path
            d="M39 48 C46 44, 57 46, 58.5 52 L58.5 74 C49 77, 40 73, 38 64 Z"
            fill={getFill('pecho')}
            {...getInteractiveProps('pecho')}
          />
          <path
            d="M81 48 C74 44, 63 46, 61.5 52 L61.5 74 C71 77, 80 73, 82 64 Z"
            fill={getFill('pecho')}
            {...getInteractiveProps('pecho')}
          />
          <rect
            x="18"
            y="66"
            width="12"
            height="29"
            rx="6"
            transform="rotate(9 24 80)"
            fill={getFill('biceps')}
            {...getInteractiveProps('biceps')}
          />
          <rect
            x="90"
            y="66"
            width="12"
            height="29"
            rx="6"
            transform="rotate(-9 96 80)"
            fill={getFill('biceps')}
            {...getInteractiveProps('biceps')}
          />
          <rect
            x="12"
            y="96"
            width="10"
            height="34"
            rx="5"
            transform="rotate(7 17 113)"
            fill={getFill('antebrazos')}
            {...getInteractiveProps('antebrazos')}
          />
          <rect
            x="98"
            y="96"
            width="10"
            height="34"
            rx="5"
            transform="rotate(-7 103 113)"
            fill={getFill('antebrazos')}
            {...getInteractiveProps('antebrazos')}
          />
          <path
            d="M39 76 L46 79 L46 116 L40 120 C36 106, 36 90, 39 76 Z"
            fill={getFill('oblicuos')}
            {...getInteractiveProps('oblicuos')}
          />
          <path
            d="M81 76 L74 79 L74 116 L80 120 C84 106, 84 90, 81 76 Z"
            fill={getFill('oblicuos')}
            {...getInteractiveProps('oblicuos')}
          />
          <rect
            x="48"
            y="79"
            width="24"
            height="44"
            rx="7"
            fill={getFill('abdomen')}
            {...getInteractiveProps('abdomen')}
          />
          <rect
            x="36"
            y="128"
            width="20"
            height="58"
            rx="9"
            fill={getFill('cuadriceps')}
            {...getInteractiveProps('cuadriceps')}
          />
          <rect
            x="64"
            y="128"
            width="20"
            height="58"
            rx="9"
            fill={getFill('cuadriceps')}
            {...getInteractiveProps('cuadriceps')}
          />
          <ellipse cx="46" cy="192" rx="7" ry="5" fill={silhouette} />
          <ellipse cx="74" cy="192" rx="7" ry="5" fill={silhouette} />
          <rect
            x="39"
            y="198"
            width="13"
            height="44"
            rx="6.5"
            fill={getFill('gemelos')}
            {...getInteractiveProps('gemelos')}
          />
          <rect
            x="68"
            y="198"
            width="13"
            height="44"
            rx="6.5"
            fill={getFill('gemelos')}
            {...getInteractiveProps('gemelos')}
          />
        </svg>
        <span className="text-[13px] font-medium" style={{ color: labelColor }}>
          Vista frontal
        </span>
      </div>

      <div className="flex flex-col items-center gap-3">
        <svg
          width={svgWidth}
          viewBox="0 0 120 260"
          aria-label="Mapa muscular vista trasera"
        >
          <ellipse cx="60" cy="21" rx="12" ry="15" fill={silhouette} />
          <rect x="54" y="34" width="12" height="10" rx="4" fill={silhouette} />
          <ellipse cx="14" cy="138" rx="6" ry="9" fill={silhouette} />
          <ellipse cx="106" cy="138" rx="6" ry="9" fill={silhouette} />
          <ellipse cx="44" cy="248" rx="9" ry="5" fill={silhouette} />
          <ellipse cx="76" cy="248" rx="9" ry="5" fill={silhouette} />

          <path
            d="M43 44 L60 39 L77 44 L70 62 L50 62 Z"
            fill={getFill('trapecio')}
            {...getInteractiveProps('trapecio')}
          />
          <ellipse
            cx="31"
            cy="56"
            rx="12"
            ry="10"
            fill={getFill('hombros')}
            {...getInteractiveProps('hombros')}
          />
          <ellipse
            cx="89"
            cy="56"
            rx="12"
            ry="10"
            fill={getFill('hombros')}
            {...getInteractiveProps('hombros')}
          />
          <path
            d="M35 62 L58 65 L58 102 L42 104 C36 90, 34 75, 35 62 Z"
            fill={getFill('dorsales')}
            {...getInteractiveProps('dorsales')}
          />
          <path
            d="M85 62 L62 65 L62 102 L78 104 C84 90, 86 75, 85 62 Z"
            fill={getFill('dorsales')}
            {...getInteractiveProps('dorsales')}
          />
          <rect
            x="18"
            y="66"
            width="12"
            height="29"
            rx="6"
            transform="rotate(9 24 80)"
            fill={getFill('triceps')}
            {...getInteractiveProps('triceps')}
          />
          <rect
            x="90"
            y="66"
            width="12"
            height="29"
            rx="6"
            transform="rotate(-9 96 80)"
            fill={getFill('triceps')}
            {...getInteractiveProps('triceps')}
          />
          <rect
            x="12"
            y="96"
            width="10"
            height="34"
            rx="5"
            transform="rotate(7 17 113)"
            fill={getFill('antebrazos')}
            {...getInteractiveProps('antebrazos')}
          />
          <rect
            x="98"
            y="96"
            width="10"
            height="34"
            rx="5"
            transform="rotate(-7 103 113)"
            fill={getFill('antebrazos')}
            {...getInteractiveProps('antebrazos')}
          />
          <rect
            x="46"
            y="103"
            width="28"
            height="21"
            rx="7"
            fill={getFill('lumbares')}
            {...getInteractiveProps('lumbares')}
          />
          <ellipse
            cx="48"
            cy="136"
            rx="13"
            ry="13"
            fill={getFill('gluteos')}
            {...getInteractiveProps('gluteos')}
          />
          <ellipse
            cx="72"
            cy="136"
            rx="13"
            ry="13"
            fill={getFill('gluteos')}
            {...getInteractiveProps('gluteos')}
          />
          <rect
            x="37"
            y="149"
            width="18"
            height="40"
            rx="8"
            fill={getFill('isquios')}
            {...getInteractiveProps('isquios')}
          />
          <rect
            x="65"
            y="149"
            width="18"
            height="40"
            rx="8"
            fill={getFill('isquios')}
            {...getInteractiveProps('isquios')}
          />
          <ellipse
            cx="46"
            cy="216"
            rx="8"
            ry="22"
            fill={getFill('gemelos')}
            {...getInteractiveProps('gemelos')}
          />
          <ellipse
            cx="74"
            cy="216"
            rx="8"
            ry="22"
            fill={getFill('gemelos')}
            {...getInteractiveProps('gemelos')}
          />
        </svg>
        <span className="text-[13px] font-medium" style={{ color: labelColor }}>
          Vista trasera
        </span>
      </div>
    </div>
  );
}

export default MuscleMap;

