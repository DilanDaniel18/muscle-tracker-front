import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginService } from '../Login/LoginService';
import { exercisesService } from './ExercisesService';
import { ExercisesScreen } from './ExercisesScreen';
import type { User } from '../../types/user';
import type { MuscleKey } from '../../components/MuscleMap';
import type {
  CreateExercisePayload,
  Exercise,
  ExerciseEquipment,
} from './ExercisesTypes';

export function ExercisesContainer() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(() =>
    loginService.getCurrentUser()
  );

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [selectedMuscle, setSelectedMuscle] = useState<'all' | MuscleKey>('all');
  const [selectedEquipment, setSelectedEquipment] = useState<
    'all' | ExerciseEquipment
  >('all');
  const [scope, setScope] = useState<'all' | 'custom'>('all');

  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(
    null
  );
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState<boolean>(false);

  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deletingExercise, setDeletingExercise] = useState<Exercise | null>(
    null
  );
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const currentUser = loginService.getCurrentUser();
    const token = loginService.getToken();

    if (!currentUser || !token) {
      navigate('/login', { replace: true });
      return;
    }

    void (async () => {
      try {
        const verified = await loginService.verifySession();
        if (!isMounted) return;
        if (!verified) {
          navigate('/login', { replace: true });
          return;
        }
        setUser(verified);

        const list = await exercisesService.listExercises();
        if (!isMounted) return;
        setExercises(list);
        setSelectedExerciseId((prev) => prev ?? list[0]?.id ?? null);
        setLoadError(null);
      } catch (err: unknown) {
        if (!isMounted) return;
        setLoadError(
          err instanceof Error
            ? err.message
            : 'No se pudo cargar la biblioteca de ejercicios.'
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleRetry = async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const list = await exercisesService.listExercises();
      setExercises(list);
      setSelectedExerciseId((prev) => prev ?? list[0]?.id ?? null);
    } catch (err: unknown) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'No se pudo cargar la biblioteca de ejercicios.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const filteredExercises = useMemo(() => {
    const query = search.trim().toLowerCase();
    return exercises.filter((ex) => {
      if (scope === 'custom' && !ex.isCustom) return false;
      if (
        selectedMuscle !== 'all' &&
        ex.primaryMuscle !== selectedMuscle &&
        !ex.secondaryMuscles.includes(selectedMuscle)
      ) {
        return false;
      }
      if (selectedEquipment !== 'all' && ex.equipment !== selectedEquipment) {
        return false;
      }
      if (query && !ex.name.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });
  }, [exercises, scope, selectedMuscle, selectedEquipment, search]);

  const selectedExercise = useMemo(() => {
    if (filteredExercises.length === 0) return null;
    return (
      filteredExercises.find((ex) => ex.id === selectedExerciseId) ??
      filteredExercises[0]
    );
  }, [filteredExercises, selectedExerciseId]);

  const customCount = useMemo(
    () => exercises.filter((ex) => ex.isCustom).length,
    [exercises]
  );

  const handleSelectExercise = (exercise: Exercise) => {
    setSelectedExerciseId(exercise.id);
    setIsMobileDetailOpen(true);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedMuscle('all');
    setSelectedEquipment('all');
    setScope('all');
  };

  const handleOpenCreate = () => {
    setEditingExercise(null);
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    if (isSaving) return;
    setIsFormOpen(false);
    setEditingExercise(null);
    setFormError(null);
  };

  const handleSaveExercise = async (payload: CreateExercisePayload) => {
    if (payload.name.trim().length < 2) {
      setFormError('El nombre debe tener al menos 2 caracteres.');
      return;
    }

    setIsSaving(true);
    setFormError(null);

    try {
      if (editingExercise) {
        const updated = await exercisesService.updateExercise(
          editingExercise.id,
          payload
        );
        setExercises((prev) =>
          prev
            .map((item) => (item.id === updated.id ? updated : item))
            .sort((a, b) => a.name.localeCompare(b.name, 'es'))
        );
        setSelectedExerciseId(updated.id);
      } else {
        const created = await exercisesService.createExercise(payload);
        setExercises((prev) =>
          [...prev, created].sort((a, b) => a.name.localeCompare(b.name, 'es'))
        );
        setSelectedExerciseId(created.id);
        setIsMobileDetailOpen(true);
      }

      setIsFormOpen(false);
      setEditingExercise(null);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Ocurrió un error al guardar el ejercicio.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingExercise) return;
    setIsDeleting(true);
    try {
      await exercisesService.deleteExercise(deletingExercise.id);
      setExercises((prev) =>
        prev.filter((item) => item.id !== deletingExercise.id)
      );
      if (selectedExerciseId === deletingExercise.id) {
        setSelectedExerciseId(null);
        setIsMobileDetailOpen(false);
      }
      setDeletingExercise(null);
    } catch (err: unknown) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'No se pudo eliminar el ejercicio.'
      );
      setDeletingExercise(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleLogout = () => {
    void loginService.logout();
    navigate('/');
  };

  return (
    <ExercisesScreen
      user={user}
      exercises={filteredExercises}
      totalCount={exercises.length}
      customCount={customCount}
      isLoading={isLoading}
      loadError={loadError}
      search={search}
      selectedMuscle={selectedMuscle}
      selectedEquipment={selectedEquipment}
      scope={scope}
      selectedExercise={selectedExercise}
      isMobileDetailOpen={isMobileDetailOpen}
      isFormOpen={isFormOpen}
      editingExercise={editingExercise}
      isSaving={isSaving}
      formError={formError}
      deletingExercise={deletingExercise}
      isDeleting={isDeleting}
      onSearchChange={setSearch}
      onMuscleChange={setSelectedMuscle}
      onEquipmentChange={setSelectedEquipment}
      onScopeChange={setScope}
      onSelectExercise={handleSelectExercise}
      onCloseMobileDetail={() => setIsMobileDetailOpen(false)}
      onResetFilters={handleResetFilters}
      onRetry={handleRetry}
      onOpenCreate={handleOpenCreate}
      onOpenEdit={handleOpenEdit}
      onCloseForm={handleCloseForm}
      onSaveExercise={handleSaveExercise}
      onRequestDelete={setDeletingExercise}
      onCancelDelete={() => setDeletingExercise(null)}
      onConfirmDelete={handleConfirmDelete}
      onLogout={handleLogout}
      onProfileClick={() => navigate('/onboarding')}
    />
  );
}

export default ExercisesContainer;

