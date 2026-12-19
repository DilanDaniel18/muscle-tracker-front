import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ACTIVITY_OPTIONS,
  BEGINNER_ACTIVITY_OPTION,
  FREQUENCY_OPTIONS,
  TOTAL_ONBOARDING_STEPS,
  type OnboardingScreenProps,
  type UserSex,
} from './OnboardingTypes';
import {
  AlertCircleIcon,
  CheckIcon,
  ChevronLeftIcon,
} from '../../components/Icons/AppleIcons';
import { DatePicker } from '../../components/DatePicker';
import { TopBar } from '../../components/TopBar';
import { BottomNav } from '../../components/BottomNav';
import './OnboardingScreen.css';

interface WheelPickerProps {
  min: number;
  max: number;
  value: number;
  unit: string;
  label: string;
  onChange: (value: number) => void;
}

const WHEEL_ITEM_HEIGHT = 34;

function WheelPicker({ min, max, value, unit, label, onChange }: WheelPickerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const clampedValue = Math.max(min, Math.min(max, Math.round(value)));
  const items = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = (clampedValue - min) * WHEEL_ITEM_HEIGHT;
  }, [clampedValue, min]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const idx = Math.max(
      0,
      Math.min(max - min, Math.round(el.scrollTop / WHEEL_ITEM_HEIGHT))
    );
    const nextVal = min + idx;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      if (nextVal !== clampedValue) {
        onChange(nextVal);
      }
    }, 60);
  };

  return (
    <div className="mt-wheel-wrap">
      <div className="mt-wheel-fade-top" aria-hidden="true" />
      <div className="mt-wheel-highlight" aria-hidden="true" />
      <div
        ref={scrollRef}
        className="mt-wheel-scroll"
        aria-label={label}
        onScroll={handleScroll}
      >
        {items.map((itemVal, idx) => (
          <button
            key={itemVal}
            type="button"
            className={`mt-wheel-item ${itemVal === clampedValue ? 'active' : ''}`}
            onClick={() => {
              scrollRef.current?.scrollTo({
                top: idx * WHEEL_ITEM_HEIGHT,
                behavior: 'smooth',
              });
              onChange(itemVal);
            }}
          >
            {itemVal} {unit}
          </button>
        ))}
      </div>
      <div className="mt-wheel-fade-bottom" aria-hidden="true" />
    </div>
  );
}

const SEX_OPTIONS: { value: UserSex; label: string }[] = [
  { value: 'M', label: 'Masculino' },
  { value: 'F', label: 'Femenino' },
  { value: 'O', label: 'Otro' },
];

export function OnboardingScreen({
  step,
  user,
  values,
  errors,
  isSubmitting,
  isEditMode = false,
  isLoadingProfile = false,
  onNextStep,
  onPrevStep,
  onPhysicalFieldChange,
  onPhysicalFormSubmit,
  onToggleActivity,
  onSelectBeginner,
  onSelectFrequency,
  onFinalSubmit,
  onDismissError,
  onLogout,
  onCancelEdit,
}: OnboardingScreenProps) {
  const [openDrawer, setOpenDrawer] = useState<
    'birthDate' | 'height' | 'weight' | null
  >(null);

  const isStatement = step === 1 || step === 3 || step === 5;
  const progressPercentage = Math.round((step / TOTAL_ONBOARDING_STEPS) * 100);

  const parsedHeight = parseInt(values.height, 10);
  const wheelHeight =
    !Number.isNaN(parsedHeight) && parsedHeight > 0 ? parsedHeight : 175;

  const parsedWeight = parseFloat(values.weight);
  const wheelWeight =
    !Number.isNaN(parsedWeight) && parsedWeight > 0 ? parsedWeight : 74;

  const isStep4Invalid =
    step === 4 && !values.isBeginner && values.activityTypes.length === 0;
  const isStep6Invalid = step === 6 && !values.exerciseFrequency;

  const sexIndex = values.sex
    ? SEX_OPTIONS.findIndex((o) => o.value === values.sex)
    : -1;

  const physicalFieldsBlock = (
    <>
      <div className="mt-ios-group">
        {/* Fecha de nacimiento */}
        <DatePicker
          id="ob-birthdate"
          variant="grouped"
          label="Fecha de nacimiento"
          value={values.birthDate}
          onChange={(iso) => onPhysicalFieldChange('birthDate', iso)}
          isOpen={openDrawer === 'birthDate'}
          onOpenChange={(next) => setOpenDrawer(next ? 'birthDate' : null)}
          hasError={Boolean(errors.birthDate)}
        />

        {/* Estatura */}
        <button
          type="button"
          className="mt-ios-row mt-ios-row-btn"
          aria-expanded={openDrawer === 'height'}
          onClick={() =>
            setOpenDrawer((prev) => (prev === 'height' ? null : 'height'))
          }
        >
          <span className="mt-ios-row-label">Estatura</span>
          <span
            className={`mt-ios-row-value tabular ${
              openDrawer === 'height' ? 'is-active' : ''
            }`}
          >
            {values.height ? `${values.height} cm` : 'Seleccionar'}
          </span>
        </button>
        <div
          className={`mt-wheel-drawer ${openDrawer === 'height' ? 'open' : ''}`}
        >
          <WheelPicker
            min={140}
            max={210}
            value={wheelHeight}
            unit="cm"
            label="Selector de estatura en centímetros"
            onChange={(v) => onPhysicalFieldChange('height', String(v))}
          />
          <div className="mt-wheel-direct">
            <label htmlFor="ob-height-input">Valor exacto (cm)</label>
            <input
              id="ob-height-input"
              type="number"
              step="1"
              min="40"
              max="280"
              placeholder="175"
              value={values.height}
              onChange={(e) => onPhysicalFieldChange('height', e.target.value)}
              className="tabular"
            />
          </div>
        </div>

        {/* Peso */}
        <button
          type="button"
          className="mt-ios-row mt-ios-row-btn"
          aria-expanded={openDrawer === 'weight'}
          onClick={() =>
            setOpenDrawer((prev) => (prev === 'weight' ? null : 'weight'))
          }
        >
          <span className="mt-ios-row-label">Peso</span>
          <span
            className={`mt-ios-row-value tabular ${
              openDrawer === 'weight' ? 'is-active' : ''
            }`}
          >
            {values.weight ? `${values.weight} kg` : 'Seleccionar'}
          </span>
        </button>
        <div
          className={`mt-wheel-drawer ${openDrawer === 'weight' ? 'open' : ''}`}
        >
          <WheelPicker
            min={40}
            max={150}
            value={wheelWeight}
            unit="kg"
            label="Selector de peso en kilogramos"
            onChange={(v) => onPhysicalFieldChange('weight', String(v))}
          />
          <div className="mt-wheel-direct">
            <label htmlFor="ob-weight-input">Valor exacto (kg)</label>
            <input
              id="ob-weight-input"
              type="number"
              step="0.1"
              min="1"
              max="999"
              placeholder="75.5"
              value={values.weight}
              onChange={(e) => onPhysicalFieldChange('weight', e.target.value)}
              className="tabular"
            />
          </div>
        </div>
      </div>

      {(errors.birthDate || errors.height || errors.weight) && (
        <div className="mt-ob-errors-stack">
          {errors.birthDate && (
            <span className="mt-ob-error">{errors.birthDate}</span>
          )}
          {errors.height && (
            <span className="mt-ob-error">{errors.height}</span>
          )}
          {errors.weight && (
            <span className="mt-ob-error">{errors.weight}</span>
          )}
        </div>
      )}

      <div className="mt-ob-group-label">Sexo</div>
      <div
        className="mt-ob-seg"
        role="radiogroup"
        aria-label="Selecciona tu sexo"
      >
        {sexIndex >= 0 && (
          <div
            className="mt-ob-seg-thumb"
            style={{
              width: 'calc(33.333% - 2px)',
              transform: `translateX(${sexIndex * 100}%)`,
            }}
          />
        )}
        {SEX_OPTIONS.map((option) => {
          const isSelected = values.sex === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`mt-ob-seg-btn ${isSelected ? 'active' : ''}`}
              onClick={() => onPhysicalFieldChange('sex', option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {errors.sex && <span className="mt-ob-error mt-2 block">{errors.sex}</span>}
    </>
  );

  const activitiesBlock = (
    <>
      <div
        className="mt-ios-group"
        role="group"
        aria-label="Opciones de tipos de ejercicio"
      >
        {ACTIVITY_OPTIONS.map((activity) => {
          const isSelected =
            !values.isBeginner && values.activityTypes.includes(activity.label);
          return (
            <button
              key={activity.id}
              type="button"
              aria-pressed={isSelected}
              className="mt-ios-row mt-ios-row-btn"
              onClick={() => onToggleActivity(activity.label)}
            >
              <span className="mt-ios-row-label">{activity.label}</span>
              <span className="mt-ios-check-slot" aria-hidden="true">
                {isSelected && <CheckIcon size={18} />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-ob-group-label">O si estás dando el primer paso</div>
      <div className="mt-ios-group">
        <button
          type="button"
          aria-pressed={values.isBeginner}
          className="mt-ios-row mt-ios-row-btn"
          onClick={onSelectBeginner}
        >
          <span className="mt-ios-row-label">{BEGINNER_ACTIVITY_OPTION}</span>
          <span className="mt-ios-check-slot" aria-hidden="true">
            {values.isBeginner && <CheckIcon size={18} />}
          </span>
        </button>
      </div>

      {errors.activityTypes && (
        <span className="mt-ob-error mt-3 block">{errors.activityTypes}</span>
      )}
    </>
  );

  const frequencyBlock = (
    <>
      <div
        className="mt-ios-group"
        role="radiogroup"
        aria-label="Frecuencia semanal de ejercicio"
      >
        {FREQUENCY_OPTIONS.map((option) => {
          const isSelected = values.exerciseFrequency === option.label;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className="mt-ios-row mt-ios-row-btn"
              onClick={() => onSelectFrequency(option.label)}
            >
              <span className="mt-ios-row-label flex-1 pr-2">
                {option.label}
              </span>
              <span className="mt-ob-freq-badge">{option.badge}</span>
              <span className="mt-ios-check-slot" aria-hidden="true">
                {isSelected && <CheckIcon size={18} />}
              </span>
            </button>
          );
        })}
      </div>

      {errors.exerciseFrequency && (
        <span className="mt-ob-error mt-3 block">
          {errors.exerciseFrequency}
        </span>
      )}
    </>
  );

  /* ==================== EDIT MODE (EXISTING PROFILE) ==================== */
  if (isEditMode) {
    return (
      <div className="mt-ob-page is-grouped">
        <TopBar user={user} onLogout={onLogout} />

        <main className="mt-ob-edit-main">
          <div className="mt-ob-edit-container">
            <header className="mt-ob-edit-header">
              <p className="mt-ob-eyebrow">Tu cuenta</p>
              <h1 className="mt-ob-edit-title">Perfil físico.</h1>
              <p className="mt-ob-section-sub mb-0">
                Revisa tu información registrada y edita solo lo que necesites.
              </p>
            </header>

            {errors.general && (
              <div className="mt-ob-alert" role="alert">
                <div className="mt-ob-alert-content">
                  <AlertCircleIcon size={18} className="shrink-0" />
                  <span>{errors.general}</span>
                </div>
                <button
                  type="button"
                  className="mt-ob-alert-close"
                  onClick={onDismissError}
                  aria-label="Cerrar alerta"
                >
                  ×
                </button>
              </div>
            )}

            {isLoadingProfile ? (
              <div className="mt-ob-edit-loading" aria-busy="true">
                Cargando tu perfil guardado...
              </div>
            ) : (
              <form
                className="mt-ob-edit-form"
                onSubmit={onFinalSubmit}
                noValidate
              >
                <section aria-labelledby="edit-physical-heading">
                  <h2 id="edit-physical-heading" className="mt-ob-edit-sec-title">
                    Datos corporales
                  </h2>
                  {physicalFieldsBlock}
                  <p className="mt-ob-helper">
                    Toca Fecha de nacimiento, Estatura o Peso para modificarlos.
                  </p>
                </section>

                <section aria-labelledby="edit-activities-heading">
                  <h2
                    id="edit-activities-heading"
                    className="mt-ob-edit-sec-title"
                  >
                    Tipos de ejercicio
                  </h2>
                  {activitiesBlock}
                </section>

                <section aria-labelledby="edit-frequency-heading">
                  <h2
                    id="edit-frequency-heading"
                    className="mt-ob-edit-sec-title"
                  >
                    Frecuencia semanal
                  </h2>
                  {frequencyBlock}
                </section>

                <div className="mt-ob-edit-actions">
                  {onCancelEdit && (
                    <button
                      type="button"
                      className="mt-ob-cancel-btn"
                      onClick={onCancelEdit}
                      disabled={isSubmitting}
                    >
                      Cancelar
                    </button>
                  )}
                  <button
                    type="submit"
                    className="mt-ob-cta mt-ob-edit-save"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="mt-ob-spinner" aria-hidden="true" />
                        <span>Guardando cambios...</span>
                      </>
                    ) : (
                      'Guardar cambios'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </main>

        <BottomNav />
      </div>
    );
  }

  /* ==================== FIRST-TIME 6-STEP ONBOARDING ==================== */
  return (
    <div className={`mt-ob-page ${isStatement ? 'is-statement' : 'is-grouped'}`}>
      {/* Top Progress Bar */}
      <header className="mt-ob-header">
        <div className="mt-ob-header-inner">
          {step > 1 ? (
            <button
              type="button"
              className="mt-ob-back-btn"
              onClick={onPrevStep}
              aria-label="Paso anterior"
            >
              <ChevronLeftIcon size={20} />
            </button>
          ) : user?.onboardingCompleted ? (
            <Link to="/dashboard" className="mt-ob-cancel-link">
              Cancelar
            </Link>
          ) : (
            <span className="mt-ob-back-spacer" aria-hidden="true" />
          )}

          <div
            className="mt-ob-progress-track"
            role="progressbar"
            aria-valuenow={progressPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progreso del onboarding: paso ${step} de ${TOTAL_ONBOARDING_STEPS}`}
          >
            <div
              className="mt-ob-progress-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <span className="mt-ob-step-count tabular">
            {step}/{TOTAL_ONBOARDING_STEPS}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-ob-main">
        <div className="mt-ob-container">
          {errors.general && (
            <div className="mt-ob-alert" role="alert">
              <div className="mt-ob-alert-content">
                <AlertCircleIcon size={18} className="shrink-0" />
                <span>{errors.general}</span>
              </div>
              <button
                type="button"
                className="mt-ob-alert-close"
                onClick={onDismissError}
                aria-label="Cerrar alerta"
              >
                ×
              </button>
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <section
              key="step-1"
              className="mt-ob-statement mt-ob-step-enter"
              aria-labelledby="ob-step1-heading"
            >
              <p className="mt-ob-eyebrow">
                {user?.name ? `Bienvenido, ${user.name}` : 'Bienvenido'}
              </p>
              <h1 id="ob-step1-heading" className="mt-ob-statement-title">
                Comencemos conociéndote mejor
              </h1>
              <p className="mt-ob-statement-sub">
                Configuraremos tu perfil físico y de entrenamiento en unos
                segundos para personalizar tu experiencia en Muscle Tracker.
              </p>
            </section>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form
              id="ob-step2-form"
              key="step-2"
              className="mt-ob-step-enter"
              onSubmit={onPhysicalFormSubmit}
              noValidate
            >
              <h1 className="mt-ob-section-title">Tu perfil físico</h1>
              <p className="mt-ob-section-sub">
                Usamos estos datos para estimar tus métricas corporales y
                calibrar tus cargas.
              </p>

              {physicalFieldsBlock}

              <p className="mt-ob-helper">
                Toca Fecha de nacimiento, Estatura o Peso para abrir cada
                selector.
              </p>
            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <section
              key="step-3"
              className="mt-ob-statement mt-ob-step-enter"
              aria-labelledby="ob-step3-heading"
            >
              <p className="mt-ob-eyebrow">Hábitos de entrenamiento</p>
              <h1 id="ob-step3-heading" className="mt-ob-statement-title">
                Cuéntanos cuál es tu tipo de actividad diaria
              </h1>
              <p className="mt-ob-statement-sub">
                Conocer las disciplinas que practicas o te interesan nos ayuda a
                adaptar tus rutinas y el seguimiento de tu progreso.
              </p>
            </section>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <section
              key="step-4"
              className="mt-ob-step-enter"
              aria-labelledby="ob-step4-heading"
            >
              <h1 id="ob-step4-heading" className="mt-ob-section-title">
                Tipos de ejercicio
              </h1>
              <p className="mt-ob-section-sub">
                Selecciona una o varias disciplinas que practiques actualmente.
              </p>

              {activitiesBlock}
            </section>
          )}

          {/* STEP 5 */}
          {step === 5 && (
            <section
              key="step-5"
              className="mt-ob-statement mt-ob-step-enter"
              aria-labelledby="ob-step5-heading"
            >
              <p className="mt-ob-eyebrow">Constancia semanal</p>
              <h1 id="ob-step5-heading" className="mt-ob-statement-title">
                ¿Qué tan seguido realizas o quieres realizar ejercicios?
              </h1>
              <p className="mt-ob-statement-sub">
                Definir tu frecuencia semanal nos permite estructurar tu volumen
                de entrenamiento y tus días de descanso.
              </p>
            </section>
          )}

          {/* STEP 6 */}
          {step === 6 && (
            <form
              id="ob-step6-form"
              key="step-6"
              className="mt-ob-step-enter"
              onSubmit={onFinalSubmit}
              noValidate
            >
              <h1 className="mt-ob-section-title">Frecuencia semanal</h1>
              <p className="mt-ob-section-sub">
                Elige cuántos días por semana planeas dedicar a tus sesiones.
              </p>

              {frequencyBlock}
            </form>
          )}
        </div>
      </main>

      {/* Fixed Bottom Pill CTA (unique key per step prevents submit carryover) */}
      <footer
        className={`mt-ob-footer ${isStatement ? 'is-statement' : 'is-grouped'}`}
      >
        <div className="mt-ob-footer-inner">
          {step === 2 ? (
            <button
              key="cta-step-2"
              type="submit"
              form="ob-step2-form"
              className="mt-ob-cta"
            >
              Continuar
            </button>
          ) : step === 6 ? (
            <button
              key="cta-step-6"
              type="submit"
              form="ob-step6-form"
              className="mt-ob-cta"
              disabled={isStep6Invalid || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="mt-ob-spinner" aria-hidden="true" />
                  <span>Guardando perfil...</span>
                </>
              ) : (
                'Finalizar y guardar perfil'
              )}
            </button>
          ) : (
            <button
              key={`cta-step-${step}`}
              type="button"
              className="mt-ob-cta"
              onClick={onNextStep}
              disabled={isStep4Invalid}
            >
              Continuar
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

export default OnboardingScreen;
