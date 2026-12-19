import { useEffect, useState, type FormEvent } from 'react';
import { TopBar } from '../../components/TopBar';
import { BottomNav } from '../../components/BottomNav';
import {
  MuscleMap,
  MUSCLE_LABELS,
  ZERO_MUSCLE_SETS,
  type MuscleKey,
} from '../../components/MuscleMap';
import {
  AlertCircleIcon,
  CloseIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from '../../components/Icons/AppleIcons';
import type { User } from '../../types/user';
import {
  CATEGORY_LABELS,
  CATEGORY_OPTIONS,
  EQUIPMENT_LABELS,
  EQUIPMENT_OPTIONS,
  METRIC_TYPE_LABELS,
  METRIC_TYPE_OPTIONS,
  MUSCLE_FILTER_ORDER,
  type CreateExercisePayload,
  type Exercise,
  type ExerciseEquipment,
  type ExerciseMetricType,
  type ExerciseMovementCategory,
} from './ExercisesTypes';
import './ExercisesScreen.css';

export interface ExercisesScreenProps {
  user: User | null;
  exercises: Exercise[];
  totalCount: number;
  customCount: number;
  isLoading: boolean;
  loadError: string | null;
  search: string;
  selectedMuscle: 'all' | MuscleKey;
  selectedEquipment: 'all' | ExerciseEquipment;
  scope: 'all' | 'custom';
  selectedExercise: Exercise | null;
  isMobileDetailOpen: boolean;
  isFormOpen: boolean;
  editingExercise: Exercise | null;
  isSaving: boolean;
  formError: string | null;
  deletingExercise: Exercise | null;
  isDeleting: boolean;
  onSearchChange: (value: string) => void;
  onMuscleChange: (muscle: 'all' | MuscleKey) => void;
  onEquipmentChange: (equipment: 'all' | ExerciseEquipment) => void;
  onScopeChange: (scope: 'all' | 'custom') => void;
  onSelectExercise: (exercise: Exercise) => void;
  onCloseMobileDetail: () => void;
  onResetFilters: () => void;
  onRetry: () => void;
  onOpenCreate: () => void;
  onOpenEdit: (exercise: Exercise) => void;
  onCloseForm: () => void;
  onSaveExercise: (payload: CreateExercisePayload) => void;
  onRequestDelete: (exercise: Exercise) => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
  onLogout: () => void;
  onProfileClick: () => void;
}

function buildExerciseMuscleMap(exercise: Exercise): Record<MuscleKey, number> {
  const map: Record<MuscleKey, number> = { ...ZERO_MUSCLE_SETS };
  for (const secondary of exercise.secondaryMuscles) {
    map[secondary] = 7; // Medio -> cian (#64D2FF)
  }
  map[exercise.primaryMuscle] = 14; // Óptimo -> verde (#30D158)
  return map;
}

interface ExerciseFormModalProps {
  editingExercise: Exercise | null;
  isSaving: boolean;
  formError: string | null;
  onClose: () => void;
  onSubmit: (payload: CreateExercisePayload) => void;
}

function ExerciseFormModal({
  editingExercise,
  isSaving,
  formError,
  onClose,
  onSubmit,
}: ExerciseFormModalProps) {
  const [name, setName] = useState(editingExercise?.name ?? '');
  const [primaryMuscle, setPrimaryMuscle] = useState<MuscleKey>(
    editingExercise?.primaryMuscle ?? 'pecho'
  );
  const [secondaryMuscles, setSecondaryMuscles] = useState<MuscleKey[]>(
    editingExercise?.secondaryMuscles ?? []
  );
  const [equipment, setEquipment] = useState<ExerciseEquipment>(
    editingExercise?.equipment ?? 'dumbbell'
  );
  const [category, setCategory] = useState<ExerciseMovementCategory>(
    editingExercise?.category ?? 'push'
  );
  const [metricType, setMetricType] = useState<ExerciseMetricType>(
    editingExercise?.metricType ?? 'weight_reps'
  );
  const [instructions, setInstructions] = useState(
    editingExercise?.instructions ?? ''
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleToggleSecondary = (muscle: MuscleKey) => {
    if (muscle === primaryMuscle) return;
    setSecondaryMuscles((prev) =>
      prev.includes(muscle)
        ? prev.filter((item) => item !== muscle)
        : [...prev, muscle]
    );
  };

  const handlePrimaryChange = (next: MuscleKey) => {
    setPrimaryMuscle(next);
    setSecondaryMuscles((prev) => prev.filter((item) => item !== next));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      primaryMuscle,
      secondaryMuscles,
      equipment,
      category,
      metricType,
      instructions: instructions.trim(),
    });
  };

  return (
    <div
      className="mt-ex-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mt-ex-modal-title"
      onClick={onClose}
    >
      <div
        className="mt-ex-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mt-ex-modal-header">
          <div>
            <p className="mt-ex-eyebrow">
              {editingExercise ? 'Editar ejercicio' : 'Ejercicio personalizado'}
            </p>
            <h2 id="mt-ex-modal-title" className="mt-ex-modal-title">
              {editingExercise ? editingExercise.name : 'Nuevo ejercicio'}
            </h2>
          </div>
          <button
            type="button"
            className="mt-ex-icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form className="mt-ex-form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="mt-ex-form-error" role="alert">
              <AlertCircleIcon size={16} className="shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="mt-ex-field">
            <label htmlFor="ex-name" className="mt-ex-label">
              Nombre del ejercicio
            </label>
            <input
              id="ex-name"
              type="text"
              className="mt-ex-input"
              placeholder="Ej. Press inclinado en máquina Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              required
            />
          </div>

          <div className="mt-ex-field-row">
            <div className="mt-ex-field">
              <label htmlFor="ex-primary" className="mt-ex-label">
                Músculo principal
              </label>
              <select
                id="ex-primary"
                className="mt-ex-select"
                value={primaryMuscle}
                onChange={(e) =>
                  handlePrimaryChange(e.target.value as MuscleKey)
                }
              >
                {MUSCLE_FILTER_ORDER.map((muscle) => (
                  <option key={muscle} value={muscle}>
                    {MUSCLE_LABELS[muscle]}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-ex-field">
              <label htmlFor="ex-equipment" className="mt-ex-label">
                Equipamiento
              </label>
              <select
                id="ex-equipment"
                className="mt-ex-select"
                value={equipment}
                onChange={(e) =>
                  setEquipment(e.target.value as ExerciseEquipment)
                }
              >
                {EQUIPMENT_OPTIONS.map((eq) => (
                  <option key={eq} value={eq}>
                    {EQUIPMENT_LABELS[eq]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-ex-field-row">
            <div className="mt-ex-field">
              <label htmlFor="ex-category" className="mt-ex-label">
                Patrón / categoría
              </label>
              <select
                id="ex-category"
                className="mt-ex-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ExerciseMovementCategory)
                }
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-ex-field">
              <label htmlFor="ex-metric" className="mt-ex-label">
                Tipo de registro
              </label>
              <select
                id="ex-metric"
                className="mt-ex-select"
                value={metricType}
                onChange={(e) =>
                  setMetricType(e.target.value as ExerciseMetricType)
                }
              >
                {METRIC_TYPE_OPTIONS.map((metric) => (
                  <option key={metric} value={metric}>
                    {METRIC_TYPE_LABELS[metric]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-ex-field">
            <span className="mt-ex-label">
              Músculos secundarios <small>(opcional)</small>
            </span>
            <div className="mt-ex-chips-grid">
              {MUSCLE_FILTER_ORDER.filter((m) => m !== primaryMuscle).map(
                (muscle) => {
                  const active = secondaryMuscles.includes(muscle);
                  return (
                    <button
                      key={muscle}
                      type="button"
                      aria-pressed={active}
                      className={`mt-ex-sec-chip ${active ? 'active' : ''}`}
                      onClick={() => handleToggleSecondary(muscle)}
                    >
                      {MUSCLE_LABELS[muscle]}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="mt-ex-field">
            <label htmlFor="ex-instructions" className="mt-ex-label">
              Técnica / notas <small>(opcional)</small>
            </label>
            <textarea
              id="ex-instructions"
              className="mt-ex-textarea"
              rows={3}
              maxLength={600}
              placeholder="Ej. Mantén escápulas retraídas y controla la fase excéntrica."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>

          <div className="mt-ex-modal-actions">
            <button
              type="button"
              className="mt-ex-btn-secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="mt-ex-btn-primary"
              disabled={isSaving}
            >
              {isSaving
                ? 'Guardando...'
                : editingExercise
                  ? 'Guardar cambios'
                  : 'Crear ejercicio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ExerciseDetailContentProps {
  exercise: Exercise;
  onEdit: (exercise: Exercise) => void;
  onDelete: (exercise: Exercise) => void;
  onCloseMobile?: () => void;
}

function ExerciseDetailContent({
  exercise,
  onEdit,
  onDelete,
  onCloseMobile,
}: ExerciseDetailContentProps) {
  const muscleMapData = buildExerciseMuscleMap(exercise);

  return (
    <div className="mt-ex-detail-card">
      <div className="mt-ex-detail-top">
        <div className="min-w-0">
          <div className="mt-ex-detail-badges">
            <span className="mt-ex-badge is-blue">
              {CATEGORY_LABELS[exercise.category]}
            </span>
            <span className="mt-ex-badge">
              {EQUIPMENT_LABELS[exercise.equipment]}
            </span>
            {exercise.isCustom && (
              <span className="mt-ex-badge is-green">Personalizado</span>
            )}
          </div>
          <h2 className="mt-ex-detail-title">{exercise.name}</h2>
          <p className="mt-ex-detail-metric">
            Registro: {METRIC_TYPE_LABELS[exercise.metricType]}
          </p>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            className="mt-ex-icon-btn lg:hidden"
            onClick={onCloseMobile}
            aria-label="Cerrar detalle"
          >
            <CloseIcon size={18} />
          </button>
        )}
      </div>

      {/* Black Contrast Muscle Map Block */}
      <div className="mt-ex-map-block">
        <MuscleMap
          dark
          setsByMuscle={muscleMapData}
          svgWidth={128}
          className="gap-8"
        />
        <div className="mt-ex-map-legend">
          <span>
            <i style={{ background: '#30D158' }} />
            Principal: <strong>{MUSCLE_LABELS[exercise.primaryMuscle]}</strong>
          </span>
          {exercise.secondaryMuscles.length > 0 && (
            <span>
              <i style={{ background: '#64D2FF' }} />
              Secundarios:{' '}
              <strong>
                {exercise.secondaryMuscles
                  .map((m) => MUSCLE_LABELS[m])
                  .join(', ')}
              </strong>
            </span>
          )}
        </div>
      </div>

      {/* Technique notes */}
      <div className="mt-ex-detail-section">
        <h3>Guía técnica</h3>
        <p>
          {exercise.instructions ||
            'Sin notas técnicas registradas todavía. Puedes mantener una técnica controlada en todo el rango de movimiento.'}
        </p>
      </div>

      {/* Custom Exercise Actions */}
      {exercise.isCustom && (
        <div className="mt-ex-detail-actions">
          <button
            type="button"
            className="mt-ex-btn-secondary flex-1"
            onClick={() => onEdit(exercise)}
          >
            <EditIcon size={16} />
            <span>Editar</span>
          </button>
          <button
            type="button"
            className="mt-ex-btn-danger"
            onClick={() => onDelete(exercise)}
          >
            <TrashIcon size={16} />
            <span>Eliminar</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function ExercisesScreen({
  user,
  exercises,
  totalCount,
  customCount,
  isLoading,
  loadError,
  search,
  selectedMuscle,
  selectedEquipment,
  scope,
  selectedExercise,
  isMobileDetailOpen,
  isFormOpen,
  editingExercise,
  isSaving,
  formError,
  deletingExercise,
  isDeleting,
  onSearchChange,
  onMuscleChange,
  onEquipmentChange,
  onScopeChange,
  onSelectExercise,
  onCloseMobileDetail,
  onResetFilters,
  onRetry,
  onOpenCreate,
  onOpenEdit,
  onCloseForm,
  onSaveExercise,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
  onLogout,
  onProfileClick,
}: ExercisesScreenProps) {
  const hasActiveFilters =
    Boolean(search.trim()) ||
    selectedMuscle !== 'all' ||
    selectedEquipment !== 'all' ||
    scope !== 'all';

  return (
    <div className="mt-ex-page">
      <TopBar
        user={user}
        onLogout={onLogout}
        onProfileClick={onProfileClick}
      />

      <main className="mt-ex-main">
        <div className="mt-ex-container">
          {/* Editorial Header */}
          <header className="mt-ex-header">
            <div>
              <p className="mt-ex-eyebrow">Biblioteca</p>
              <div className="mt-ex-title-row">
                <h1 className="mt-ex-title">Ejercicios.</h1>
                <span className="mt-ex-count tabular">
                  {exercises.length} de {totalCount}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="mt-ex-btn-primary"
              onClick={onOpenCreate}
            >
              <PlusIcon size={17} />
              <span>Nuevo ejercicio</span>
            </button>
          </header>

          {/* Controls Bar */}
          <section className="mt-ex-controls" aria-label="Filtros de ejercicios">
            <div className="mt-ex-controls-top">
              <div className="mt-ex-search-wrap">
                <SearchIcon size={17} className="mt-ex-search-icon" />
                <input
                  type="search"
                  className="mt-ex-search-input"
                  placeholder="Buscar ejercicio (ej. Press banca, Sentadilla...)"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  aria-label="Buscar ejercicio"
                />
                {search && (
                  <button
                    type="button"
                    className="mt-ex-search-clear"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpiar búsqueda"
                  >
                    <CloseIcon size={14} />
                  </button>
                )}
              </div>

              <div className="mt-ex-scope-seg" role="tablist" aria-label="Origen">
                <div
                  className="mt-ex-scope-thumb"
                  style={{
                    width: 'calc(50% - 2px)',
                    transform:
                      scope === 'custom' ? 'translateX(100%)' : 'translateX(0)',
                  }}
                />
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'all'}
                  className={scope === 'all' ? 'active' : ''}
                  onClick={() => onScopeChange('all')}
                >
                  Todos
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'custom'}
                  className={scope === 'custom' ? 'active' : ''}
                  onClick={() => onScopeChange('custom')}
                >
                  Míos ({customCount})
                </button>
              </div>

              <select
                className="mt-ex-equip-select"
                value={selectedEquipment}
                onChange={(e) =>
                  onEquipmentChange(
                    e.target.value as 'all' | ExerciseEquipment
                  )
                }
                aria-label="Filtrar por equipamiento"
              >
                <option value="all">Todo el equipo</option>
                {EQUIPMENT_OPTIONS.map((eq) => (
                  <option key={eq} value={eq}>
                    {EQUIPMENT_LABELS[eq]}
                  </option>
                ))}
              </select>
            </div>

            {/* Muscle Filter Pills */}
            <div
              className="mt-ex-muscle-strip"
              role="group"
              aria-label="Filtrar por grupo muscular"
            >
              <button
                type="button"
                className={`mt-ex-muscle-pill ${
                  selectedMuscle === 'all' ? 'active' : ''
                }`}
                onClick={() => onMuscleChange('all')}
              >
                Todos
              </button>
              {MUSCLE_FILTER_ORDER.map((muscle) => (
                <button
                  key={muscle}
                  type="button"
                  className={`mt-ex-muscle-pill ${
                    selectedMuscle === muscle ? 'active' : ''
                  }`}
                  onClick={() => onMuscleChange(muscle)}
                >
                  {MUSCLE_LABELS[muscle]}
                </button>
              ))}
            </div>
          </section>

          {/* Error State */}
          {loadError && !isLoading && (
            <div className="mt-ex-state-card" role="alert">
              <AlertCircleIcon size={24} className="mt-ex-state-error-icon" />
              <h2>No se pudo cargar el catálogo</h2>
              <p>{loadError}</p>
              <button
                type="button"
                className="mt-ex-btn-primary"
                onClick={onRetry}
              >
                Reintentar
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="mt-ex-skeleton-grid" aria-busy="true">
              <div className="mt-ex-skeleton-list">
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="mt-ex-skeleton-row" />
                ))}
              </div>
              <div className="mt-ex-skeleton-detail hidden lg:block" />
            </div>
          )}

          {/* Master - Detail Content */}
          {!isLoading && !loadError && (
            <div className="mt-ex-layout">
              {/* Left Column: Grouped List */}
              <section className="mt-ex-list-col" aria-label="Lista de ejercicios">
                {exercises.length === 0 ? (
                  <div className="mt-ex-state-card">
                    <h2>Sin resultados</h2>
                    <p>
                      {scope === 'custom' && customCount === 0
                        ? 'Aún no has creado ejercicios personalizados. Añade el primero para usarlo en tus rutinas.'
                        : 'Ningún ejercicio coincide con los filtros actuales.'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      {hasActiveFilters && (
                        <button
                          type="button"
                          className="mt-ex-btn-secondary"
                          onClick={onResetFilters}
                        >
                          Limpiar filtros
                        </button>
                      )}
                      <button
                        type="button"
                        className="mt-ex-btn-primary"
                        onClick={onOpenCreate}
                      >
                        <PlusIcon size={16} />
                        <span>Crear ejercicio</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-ex-grouped-list">
                    {exercises.map((exercise) => {
                      const isActive = selectedExercise?.id === exercise.id;
                      return (
                        <button
                          key={exercise.id}
                          type="button"
                          className={`mt-ex-row ${isActive ? 'is-selected' : ''}`}
                          onClick={() => onSelectExercise(exercise)}
                        >
                          <div className="mt-ex-row-main">
                            <span className="mt-ex-row-name">
                              {exercise.name}
                            </span>
                            <span className="mt-ex-row-meta">
                              {MUSCLE_LABELS[exercise.primaryMuscle]} ·{' '}
                              {EQUIPMENT_LABELS[exercise.equipment]}
                            </span>
                          </div>
                          {exercise.isCustom && (
                            <span className="mt-ex-row-badge">Mío</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Right Column: Sticky Detail (Desktop) */}
              <aside className="mt-ex-detail-col hidden lg:block">
                {selectedExercise && (
                  <ExerciseDetailContent
                    exercise={selectedExercise}
                    onEdit={onOpenEdit}
                    onDelete={onRequestDelete}
                  />
                )}
              </aside>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Detail Sheet */}
      {isMobileDetailOpen && selectedExercise && (
        <div
          className="mt-ex-modal-backdrop lg:hidden"
          role="dialog"
          aria-modal="true"
          onClick={onCloseMobileDetail}
        >
          <div
            className="mt-ex-mobile-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <ExerciseDetailContent
              exercise={selectedExercise}
              onEdit={(ex) => {
                onCloseMobileDetail();
                onOpenEdit(ex);
              }}
              onDelete={(ex) => {
                onCloseMobileDetail();
                onRequestDelete(ex);
              }}
              onCloseMobile={onCloseMobileDetail}
            />
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {isFormOpen && (
        <ExerciseFormModal
          key={editingExercise?.id ?? 'new'}
          editingExercise={editingExercise}
          isSaving={isSaving}
          formError={formError}
          onClose={onCloseForm}
          onSubmit={onSaveExercise}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingExercise && (
        <div
          className="mt-ex-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={onCancelDelete}
        >
          <div
            className="mt-ex-confirm-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>¿Eliminar ejercicio?</h2>
            <p>
              Se eliminará <strong>{deletingExercise.name}</strong> de tu
              biblioteca personal. Esta acción no se puede deshacer.
            </p>
            <div className="mt-ex-modal-actions">
              <button
                type="button"
                className="mt-ex-btn-secondary"
                onClick={onCancelDelete}
                disabled={isDeleting}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="mt-ex-btn-danger-solid"
                onClick={onConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}

export default ExercisesScreen;

