import { loginService } from '../Login/LoginService';
import type { CreateExercisePayload, Exercise } from './ExercisesTypes';

const API_BASE = '/api/exercises';

interface ApiResponse<T> {
  status: 'success' | 'error';
  code?: string;
  message: string;
  data?: T;
}

export class ExercisesService {
  async listExercises(): Promise<Exercise[]> {
    try {
      const response = await fetch(API_BASE, {
        method: 'GET',
        headers: loginService.getAuthHeaders(),
      });

      const result = (await response.json()) as ApiResponse<Exercise[]>;

      if (!response.ok || result.status !== 'success' || !result.data) {
        throw new Error(
          result.message || 'No se pudieron cargar los ejercicios.'
        );
      }

      return result.data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw new Error(err.message, { cause: err });
      }
      throw new Error('Error de conexión con el servidor al cargar ejercicios.', {
        cause: err,
      });
    }
  }

  async createExercise(payload: CreateExercisePayload): Promise<Exercise> {
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: loginService.getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ApiResponse<Exercise>;

      if (!response.ok || result.status !== 'success' || !result.data) {
        throw new Error(
          result.message || 'No se pudo crear el ejercicio personalizado.'
        );
      }

      return result.data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw new Error(err.message, { cause: err });
      }
      throw new Error('Error de conexión al crear el ejercicio.', { cause: err });
    }
  }

  async updateExercise(
    id: string,
    payload: CreateExercisePayload
  ): Promise<Exercise> {
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: loginService.getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ApiResponse<Exercise>;

      if (!response.ok || result.status !== 'success' || !result.data) {
        throw new Error(
          result.message || 'No se pudo actualizar el ejercicio.'
        );
      }

      return result.data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw new Error(err.message, { cause: err });
      }
      throw new Error('Error de conexión al actualizar el ejercicio.', {
        cause: err,
      });
    }
  }

  async deleteExercise(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
        headers: loginService.getAuthHeaders(),
      });

      const result = (await response.json()) as ApiResponse<null>;

      if (!response.ok || result.status !== 'success') {
        throw new Error(
          result.message || 'No se pudo eliminar el ejercicio.'
        );
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw new Error(err.message, { cause: err });
      }
      throw new Error('Error de conexión al eliminar el ejercicio.', {
        cause: err,
      });
    }
  }
}

export const exercisesService = new ExercisesService();
export default exercisesService;

