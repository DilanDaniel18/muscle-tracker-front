import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';
import { BottomNav } from '../../components/BottomNav';
import {
  MuscleMap,
  DEMO_MUSCLE_SETS,
  ZERO_MUSCLE_SETS,
  MUSCLE_LABELS,
  getMuscleLevelMeta,
  type MuscleKey,
} from '../../components/MuscleMap';
import {
  BoltIcon,
  ChartBarsIcon,
  ChevronRightIcon,
  ClockIcon,
  RoutineListIcon,
  SlidersIcon,
  SparklesIcon,
} from '../../components/Icons/AppleIcons';
import type { User } from '../../types/user';
import './DashboardScreen.css';

export interface DashboardScreenProps {
  user: User | null;
  onLogout?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
}

const SEX_LABELS: Record<string, string> = {
  M: 'Masculino',
  F: 'Femenino',
  O: 'Otro',
};

function getFormattedToday(): string {
  try {
    const formatted = new Intl.DateTimeFormat('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(new Date());
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  } catch {
    return 'Resumen actual';
  }
}

function getRecommendedFocus(user: User | null): {
  tag: string;
  title: string;
  description: string;
  cadence: string;
} {
  if (user?.isBeginner) {
    return {
      tag: 'Iniciación progresiva',
      title: 'Cuerpo completo guiado',
      description:
        'Sesiones breves enfocadas en técnica, patrones básicos de movimiento y constancia semanal antes de subir volumen.',
      cadence: '2–3 días recomendados · ~40 min',
    };
  }

  const freq = user?.exerciseFrequency ?? '';
  if (freq.includes('6 a 7')) {
    return {
      tag: 'Alto rendimiento',
      title: 'Empuje · Tirón · Pierna (x2)',
      description:
        'Doble frecuencia por grupo muscular con días de control de fatiga para maximizar hipertrofia y fuerza.',
      cadence: '6 días / semana · ~60 min',
    };
  }
  if (freq.includes('4 a 5')) {
    return {
      tag: 'Equilibrio sólido',
      title: 'Torso · Pierna / PPL',
      description:
        'Distribución ideal para acumular entre 10 y 20 series semanales por músculo con recuperación suficiente.',
      cadence: '4–5 días / semana · ~55 min',
    };
  }
  if (freq.includes('dos a tres')) {
    return {
      tag: 'Frecuencia base',
      title: 'Cuerpo completo',
      description:
        'Entrenamientos eficientes centrados en ejercicios multiarticulares para trabajar todo el cuerpo en cada sesión.',
      cadence: '2–3 días / semana · ~50 min',
    };
  }
  if (freq.includes('Una vez')) {
    return {
      tag: 'Primer paso',
      title: 'Cuerpo completo esencial',
      description:
        'Una sesión semanal bien estructurada para mantener estímulo muscular y construir el hábito de forma sostenible.',
      cadence: '1 día / semana · ~45 min',
    };
  }

  return {
    tag: 'Sin configurar',
    title: 'Define tu plan semanal',
    description:
      'Completa tu perfil físico y frecuencia de entrenamiento para recibir una estructura semanal sugerida.',
    cadence: 'Toma menos de 1 minuto',
  };
}

export function DashboardScreen({
  user,
  onLogout,
  onProfileClick,
  onSettingsClick,
}: DashboardScreenProps) {
  const [mapMode, setMapMode] = useState<'real' | 'demo'>('real');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleKey>('pecho');

  const hasProfileData = Boolean(
    user &&
      (user.onboardingCompleted ||
        user.birthDate ||
        user.height ||
        user.weight ||
        (user.activityTypes && user.activityTypes.length > 0) ||
        user.exerciseFrequency)
  );

  const bmiValue =
    user?.weight && user?.height && user.height > 0
      ? (user.weight / (user.height / 100) ** 2).toFixed(1)
      : null;

  const focus = getRecommendedFocus(user);
  const activeSets = mapMode === 'demo' ? DEMO_MUSCLE_SETS : ZERO_MUSCLE_SETS;
  const selectedSets = activeSets[selectedMuscle];
  const selectedMeta = getMuscleLevelMeta(selectedSets, true);

  return (
    <div className="mt-dash-page">
      <TopBar
        user={user}
        onLogout={onLogout}
        onProfileClick={onProfileClick}
        onSettingsClick={onSettingsClick}
      />

      <main className="mt-dash-main">
        <div className="mt-dash-container">
          {/* Editorial Greeting Header */}
          <header className="mt-dash-header">
            <div>
              <p className="mt-dash-date">{getFormattedToday()}</p>
              <h1 className="mt-dash-title">
                Hola{user?.name ? `, ${user.name}.` : '.'}
              </h1>
            </div>

            {onProfileClick && (
              <button
                type="button"
                className={`mt-dash-action-btn ${
                  hasProfileData ? 'is-secondary' : 'is-primary'
                }`}
                onClick={onProfileClick}
              >
                {hasProfileData ? (
                  <>
                    <SlidersIcon size={16} />
                    <span>Actualizar perfil físico</span>
                  </>
                ) : (
                  <>
                    <SparklesIcon size={16} />
                    <span>Completar onboarding</span>
                  </>
                )}
              </button>
            )}
          </header>

          {/* Top 2-Column Editorial Cards */}
          <section className="mt-dash-top-grid" aria-label="Resumen de perfil">
            {/* Profile Card */}
            <article className="mt-dash-card">
              <div className="mt-dash-card-head">
                <span className="mt-dash-eyebrow">Tu perfil físico</span>
                {hasProfileData && user?.exerciseFrequency && (
                  <span className="mt-dash-freq-pill">{user.exerciseFrequency}</span>
                )}
              </div>

              {hasProfileData && user ? (
                <>
                  <div className="mt-dash-kpi-grid">
                    <div className="mt-dash-kpi">
                      <span className="mt-dash-kpi-label">Estatura</span>
                      <span className="mt-dash-kpi-val num-rounded">
                        {user.height ? (
                          <>
                            {user.height}
                            <small> cm</small>
                          </>
                        ) : (
                          '—'
                        )}
                      </span>
                    </div>
                    <div className="mt-dash-kpi">
                      <span className="mt-dash-kpi-label">Peso</span>
                      <span className="mt-dash-kpi-val num-rounded">
                        {user.weight ? (
                          <>
                            {user.weight}
                            <small> kg</small>
                          </>
                        ) : (
                          '—'
                        )}
                      </span>
                    </div>
                    <div className="mt-dash-kpi">
                      <span className="mt-dash-kpi-label">IMC est.</span>
                      <span className="mt-dash-kpi-val num-rounded">
                        {bmiValue ?? '—'}
                      </span>
                    </div>
                    <div className="mt-dash-kpi">
                      <span className="mt-dash-kpi-label">Sexo</span>
                      <span className="mt-dash-kpi-val mt-dash-kpi-text">
                        {user.sex ? SEX_LABELS[user.sex] || user.sex : '—'}
                      </span>
                    </div>
                  </div>

                  {user.activityTypes && user.activityTypes.length > 0 && (
                    <div className="mt-dash-activities">
                      <span className="mt-dash-kpi-label">
                        Disciplinas seleccionadas
                      </span>
                      <div className="mt-dash-chips">
                        {user.activityTypes.map((activity) => (
                          <span key={activity} className="mt-dash-chip">
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-dash-empty-profile">
                  <h2>Configura tu punto de partida</h2>
                  <p>
                    Registra tus medidas, disciplinas y frecuencia semanal para
                    calibrar tus futuras rutinas.
                  </p>
                  {onProfileClick && (
                    <button
                      type="button"
                      className="mt-dash-action-btn is-primary"
                      onClick={onProfileClick}
                    >
                      Iniciar onboarding
                    </button>
                  )}
                </div>
              )}
            </article>

            {/* Recommended Focus Card */}
            <article className="mt-dash-card mt-dash-focus-card">
              <div>
                <div className="mt-dash-card-head">
                  <span className="mt-dash-eyebrow is-blue">
                    Enfoque recomendado
                  </span>
                  <span className="mt-dash-focus-icon">
                    <BoltIcon size={18} />
                  </span>
                </div>
                <div className="mt-dash-focus-tag">{focus.tag}</div>
                <h2 className="mt-dash-focus-title">{focus.title}</h2>
                <p className="mt-dash-focus-desc">{focus.description}</p>
              </div>

              <div className="mt-dash-focus-footer">
                <span className="mt-dash-cadence">{focus.cadence}</span>
                <span className="mt-dash-soon-pill">
                  Rutinas y sesiones · Próximamente
                </span>
              </div>
            </article>
          </section>

          {/* Focused Pure Black Contrast Block: Interactive Muscle Map */}
          <section
            className="mt-dash-black-block"
            aria-label="Mapa muscular interactivo"
          >
            <div className="mt-dash-black-head">
              <div>
                <p className="mt-dash-black-eyebrow">
                  Mapa muscular interactivo
                </p>
                <h2 className="mt-dash-black-title">Tu cuerpo, en un mapa.</h2>
                <p className="mt-dash-black-sub">
                  Aquí se reflejarán tus series semanales reales por grupo
                  muscular. Toca cualquier región para ver su objetivo óptimo.
                </p>
              </div>

              <div
                className="mt-dash-dark-seg"
                role="tablist"
                aria-label="Modo de visualización del mapa"
              >
                <div
                  className="mt-dash-dark-seg-thumb"
                  style={{
                    width: 'calc(50% - 2px)',
                    transform:
                      mapMode === 'demo' ? 'translateX(100%)' : 'translateX(0)',
                  }}
                />
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapMode === 'real'}
                  className={mapMode === 'real' ? 'active' : ''}
                  onClick={() => setMapMode('real')}
                >
                  Tu semana
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapMode === 'demo'}
                  className={mapMode === 'demo' ? 'active' : ''}
                  onClick={() => setMapMode('demo')}
                >
                  Ejemplo activo
                </button>
              </div>
            </div>

            <div className="mt-dash-map-body">
              <MuscleMap
                dark
                setsByMuscle={activeSets}
                selectedMuscle={selectedMuscle}
                onSelectMuscle={setSelectedMuscle}
                svgWidth={154}
              />

              <div className="mt-dash-map-info">
                <div className="mt-dash-map-detail">
                  <div>
                    <div className="mt-dash-map-detail-name">
                      {MUSCLE_LABELS[selectedMuscle]}
                    </div>
                    <div className="mt-dash-map-detail-sets tabular">
                      {selectedSets}{' '}
                      {selectedSets === 1 ? 'serie' : 'series'}{' '}
                      {mapMode === 'demo'
                        ? 'en ejemplo semanal'
                        : 'registradas esta semana'}
                    </div>
                  </div>
                  <span
                    className="mt-dash-map-badge"
                    style={{
                      background: selectedMeta.badgeBg,
                      color: selectedMeta.badgeText,
                    }}
                  >
                    {selectedMeta.label}
                  </span>
                </div>

                <div className="mt-dash-map-range">
                  <span>Rango óptimo recomendado</span>
                  <strong className="tabular">10–20 series / semana</strong>
                </div>

                <div className="mt-dash-map-legend">
                  <span>
                    <i style={{ background: '#3A3A3C' }} />
                    0–4 series
                  </span>
                  <span>
                    <i style={{ background: '#64D2FF' }} />
                    5–9 series
                  </span>
                  <span>
                    <i style={{ background: '#30D158' }} />
                    10–20 óptimo
                  </span>
                  <span>
                    <i style={{ background: '#FF9F0A' }} />
                    &gt;20 alto
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom 3-Column Upcoming Modules */}
          <section aria-label="Próximos módulos">
            <h2 className="mt-dash-modules-heading">Módulos</h2>
            <div className="mt-dash-modules-grid">
              <Link
                to="/exercises"
                className="mt-dash-module-card mt-dash-module-link"
              >
                <span className="mt-dash-mod-icon is-blue">
                  <RoutineListIcon size={22} />
                </span>
                <h3>Biblioteca de ejercicios</h3>
                <p>
                  Catálogo por grupo muscular, equipo y patrón de movimiento,
                  con ejercicios personalizados.
                </p>
                <span className="mt-dash-mod-cta">
                  <span>Abrir biblioteca</span>
                  <ChevronRightIcon size={14} />
                </span>
              </Link>

              <article className="mt-dash-module-card">
                <span className="mt-dash-mod-icon is-green">
                  <ClockIcon size={22} />
                </span>
                <h3>Entrenamiento en vivo</h3>
                <p>
                  Registro de peso, repeticiones y RPE con referencia de la
                  sesión anterior y temporizador de descanso.
                </p>
                <span className="mt-dash-mod-status">En preparación</span>
              </article>

              <article className="mt-dash-module-card">
                <span className="mt-dash-mod-icon is-orange">
                  <ChartBarsIcon size={22} />
                </span>
                <h3>Récords y progreso</h3>
                <p>
                  Seguimiento de 1RM estimado, volumen semanal, rachas e
                  historial completo de tus sesiones.
                </p>
                <span className="mt-dash-mod-status">En preparación</span>
              </article>
            </div>
          </section>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

export default DashboardScreen;
