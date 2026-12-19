import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loginService } from '../Login/LoginService';
import {
  MuscleMap,
  DEMO_MUSCLE_SETS,
  MUSCLE_LABELS,
  getMuscleLevelMeta,
  type MuscleKey,
} from '../../components/MuscleMap';
import {
  BrandDumbbellIcon,
  ChartBarsIcon,
  ChevronRightIcon,
  ClockIcon,
  RoutineListIcon,
} from '../../components/Icons/AppleIcons';
import './LandingPage.css';

export function LandingPage() {
  const isAuthenticated = loginService.isAuthenticated();
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleKey>('pecho');

  useEffect(() => {
    const nodes = document.querySelectorAll('.mt-reveal');
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  const selectedSets = DEMO_MUSCLE_SETS[selectedMuscle];
  const selectedMeta = getMuscleLevelMeta(selectedSets, true);

  return (
    <div className="mt-landing">
      {/* Global Apple-style Translucent Nav */}
      <header className="mt-landing-nav" role="banner">
        <div className="mt-landing-nav-inner">
          <Link to="/" className="mt-landing-brand" aria-label="Muscle Tracker">
            <span className="mt-landing-brand-mark">
              <BrandDumbbellIcon size={14} />
            </span>
            <span>Muscle Tracker</span>
          </Link>

          <nav className="mt-landing-links hidden sm:flex" aria-label="Navegación principal">
            <a href="#funciones">Funciones</a>
            <a href="#mapa">Mapa muscular</a>
            <a href="#funciones">Rutinas</a>
          </nav>

          <div className="mt-landing-nav-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="mt-landing-nav-pill">
                Ir a tu panel
              </Link>
            ) : (
              <>
                <Link to="/login" className="mt-landing-nav-signin">
                  Iniciar sesión
                </Link>
                <Link to="/login?mode=register" className="mt-landing-nav-pill">
                  Comenzar
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section (#FBFBFD) */}
        <section className="mt-landing-hero">
          <div className="mt-landing-hero-inner">
            <p className="mt-landing-eyebrow">Muscle Tracker</p>
            <h1 className="mt-landing-hero-title">
              Cada repetición,
              <br />
              cuenta.
            </h1>
            <p className="mt-landing-hero-sub">
              Registra, entiende y mejora tu entrenamiento.
            </p>

            <div className="mt-landing-hero-ctas">
              {isAuthenticated ? (
                <Link to="/dashboard" className="mt-cta-primary">
                  Ir a mi panel
                </Link>
              ) : (
                <Link to="/login?mode=register" className="mt-cta-primary">
                  Comenzar gratis
                </Link>
              )}
              <a href="#mapa" className="mt-cta-link">
                <span>Ver cómo funciona</span>
                <ChevronRightIcon size={15} />
              </a>
            </div>

            {/* Static Product Preview Phone */}
            <div className="mt-hero-phone" aria-label="Vista previa de la aplicación">
              <div className="mt-hero-island" aria-hidden="true" />
              <div className="mt-hero-phone-body">
                <div className="mt-hero-phone-header">
                  <div>
                    <div className="mt-hero-phone-date">Sáb, 19 dic</div>
                    <div className="mt-hero-phone-title">Hoy</div>
                  </div>
                  <div className="mt-hero-phone-avatar" aria-hidden="true">
                    D
                  </div>
                </div>

                {/* Activity Rings Preview */}
                <div className="mt-hero-phone-card mt-hero-rings-card">
                  <svg
                    width="88"
                    height="88"
                    viewBox="0 0 128 128"
                    className="shrink-0"
                    aria-hidden="true"
                  >
                    <circle
                      cx="64"
                      cy="64"
                      r="52"
                      fill="none"
                      stroke="#FF9500"
                      strokeOpacity="0.2"
                      strokeWidth="11"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="40"
                      fill="none"
                      stroke="#34C759"
                      strokeOpacity="0.2"
                      strokeWidth="11"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="28"
                      fill="none"
                      stroke="#007AFF"
                      strokeOpacity="0.2"
                      strokeWidth="11"
                    />
                    <g transform="rotate(-90 64 64)">
                      <circle
                        cx="64"
                        cy="64"
                        r="52"
                        fill="none"
                        stroke="#FF9500"
                        strokeWidth="11"
                        strokeLinecap="round"
                        strokeDasharray="326.7"
                        strokeDashoffset="55"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="40"
                        fill="none"
                        stroke="#34C759"
                        strokeWidth="11"
                        strokeLinecap="round"
                        strokeDasharray="251.3"
                        strokeDashoffset="63"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="28"
                        fill="none"
                        stroke="#007AFF"
                        strokeWidth="11"
                        strokeLinecap="round"
                        strokeDasharray="175.9"
                        strokeDashoffset="63"
                      />
                    </g>
                  </svg>
                  <div className="mt-hero-rings-metrics">
                    <div>
                      <span className="mt-ring-dot" style={{ background: '#FF9500' }} />
                      <span className="mt-ring-label">Volumen</span>
                      <div className="mt-ring-val tabular">12 480 kg</div>
                    </div>
                    <div>
                      <span className="mt-ring-dot" style={{ background: '#34C759' }} />
                      <span className="mt-ring-label">Sesiones</span>
                      <div className="mt-ring-val tabular">3 / 4</div>
                    </div>
                    <div>
                      <span className="mt-ring-dot" style={{ background: '#007AFF' }} />
                      <span className="mt-ring-label">Racha</span>
                      <div className="mt-ring-val tabular">9 días</div>
                    </div>
                  </div>
                </div>

                {/* Next Workout Card */}
                <div className="mt-hero-section-label">Siguiente entrenamiento</div>
                <div className="mt-hero-phone-card">
                  <div className="mt-hero-workout-tag">PPL · Día 1</div>
                  <div className="mt-hero-workout-name">Empuje</div>
                  <div className="mt-hero-workout-meta">
                    Pecho · Hombro · Tríceps · ~55 min
                  </div>
                  <div className="mt-hero-workout-btn">Empezar</div>
                </div>

                {/* Recent Sessions List */}
                <div className="mt-hero-section-label">Recientes</div>
                <div className="mt-hero-phone-list">
                  <div className="mt-hero-list-row">
                    <div>
                      <div className="mt-hero-row-title">Tirón</div>
                      <div className="mt-hero-row-sub">Jue 17 dic · 52 min</div>
                    </div>
                    <span className="mt-hero-row-val tabular">9 840 kg</span>
                  </div>
                  <div className="mt-hero-list-row">
                    <div>
                      <div className="mt-hero-row-title">Pierna</div>
                      <div className="mt-hero-row-sub">Mar 15 dic · 61 min</div>
                    </div>
                    <span className="mt-hero-row-val tabular">14 200 kg</span>
                  </div>
                  <div className="mt-hero-list-row">
                    <div>
                      <div className="mt-hero-row-title">Empuje</div>
                      <div className="mt-hero-row-sub">Dom 13 dic · 48 min</div>
                    </div>
                    <span className="mt-hero-row-val tabular">8 900 kg</span>
                  </div>
                </div>
              </div>

              <div className="mt-hero-tabbar" aria-hidden="true">
                <span className="active">Hoy</span>
                <span>Entrenar</span>
                <span>Progreso</span>
                <span>Ejercicios</span>
                <span>Perfil</span>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Contrast Section: Interactive Muscle Map */}
        <section id="mapa" className="mt-landing-dark">
          <div className="mt-landing-dark-inner">
            <div className="mt-reveal">
              <p className="mt-landing-dark-eyebrow">Progreso visual</p>
              <h2 className="mt-landing-dark-title">Tu cuerpo, en un mapa.</h2>
              <p className="mt-landing-dark-sub">
                Cada serie semanal ilumina los grupos musculares trabajados para
                detectar desbalances de un solo vistazo. Toca cualquier región.
              </p>
            </div>

            <div className="mt-reveal">
              <MuscleMap
                dark
                setsByMuscle={DEMO_MUSCLE_SETS}
                selectedMuscle={selectedMuscle}
                onSelectMuscle={setSelectedMuscle}
                svgWidth={168}
              />
            </div>

            <div className="mt-reveal mt-landing-muscle-pill">
              <div>
                <div className="mt-landing-muscle-name">
                  {MUSCLE_LABELS[selectedMuscle]}
                </div>
                <div className="mt-landing-muscle-sets tabular">
                  {selectedSets} series semanales (ejemplo)
                </div>
              </div>
              <span
                className="mt-landing-muscle-badge"
                style={{
                  background: selectedMeta.badgeBg,
                  color: selectedMeta.badgeText,
                }}
              >
                {selectedMeta.label}
              </span>
            </div>

            <div className="mt-reveal mt-landing-legend">
              <span>
                <i style={{ background: '#3A3A3C' }} />
                Poco (0–4 series)
              </span>
              <span>
                <i style={{ background: '#64D2FF' }} />
                Medio (5–9)
              </span>
              <span>
                <i style={{ background: '#30D158' }} />
                Óptimo (10–20)
              </span>
              <span>
                <i style={{ background: '#FF9F0A' }} />
                Alto (&gt;20)
              </span>
            </div>
          </div>
        </section>

        {/* 3-Column Feature Cards (#F5F5F7) */}
        <section id="funciones" className="mt-landing-features">
          <div className="mt-landing-features-inner">
            <div className="mt-reveal text-center mb-14">
              <h2 className="mt-landing-features-title">
                Diseñado para no estorbar.
              </h2>
            </div>

            <div className="mt-landing-grid">
              <article className="mt-reveal mt-feature-card">
                <span className="mt-feature-icon mt-icon-blue">
                  <RoutineListIcon size={28} />
                </span>
                <h3>Rutinas que se adaptan</h3>
                <p>
                  Desde tu onboarding estructuramos un enfoque según tu
                  experiencia, disciplinas y días disponibles.
                </p>
              </article>

              <article className="mt-reveal mt-feature-card">
                <span className="mt-feature-icon mt-icon-green">
                  <ClockIcon size={28} />
                </span>
                <h3>Registro en segundos</h3>
                <p>
                  Consulta lo que levantaste la última vez, marca la serie y
                  deja que el temporizador de descanso corra solo.
                </p>
              </article>

              <article className="mt-reveal mt-feature-card">
                <span className="mt-feature-icon mt-icon-orange">
                  <ChartBarsIcon size={28} />
                </span>
                <h3>Progreso que se ve</h3>
                <p>
                  Récords personales, volumen por periodo y un mapa muscular
                  claro para saber qué toca reforzar.
                </p>
              </article>
            </div>

            <div className="mt-reveal text-center mt-14">
              {isAuthenticated ? (
                <Link to="/dashboard" className="mt-cta-primary">
                  Abrir mi panel
                </Link>
              ) : (
                <Link to="/login?mode=register" className="mt-cta-primary">
                  Crear mi cuenta gratis
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-landing-footer">
        <div className="mt-landing-footer-inner">
          <span>Muscle Tracker</span>
          <span>Control y seguimiento de entrenamiento</span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

