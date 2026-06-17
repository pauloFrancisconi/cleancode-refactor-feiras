import { Feirante } from '../../../../types/models';
import { authenticatedFetch } from './apiService';

type FeiranteInput = Omit<Feirante, 'id'>;

export const fetchFeirantes = async (): Promise<Feirante[]> => {
  try {
    const response = await authenticatedFetch('/feirantes');
    return response?.content ?? [];
  } catch {
    return [];
  }
};

export const addFeirante = async (feirante: FeiranteInput): Promise<Feirante> => {
  try {
    return await authenticatedFetch('/feirantes', {
      method: 'POST',
      body: JSON.stringify(feirante),
    });
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes('Validation failed')) {
      throw new Error('CNPJ inválido: Verifique o número e tente novamente.');
    }
    throw error instanceof Error ? error : new Error('Erro desconhecido ao adicionar feirante.');
  }
};

export const updateFeirante = async (id: number, data: FeiranteInput): Promise<Feirante> => {
  return authenticatedFetch(`/feirantes/feirante/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const deleteFeirante = async (id: number): Promise<void> => {
  await authenticatedFetch(`/feirantes/feirante/${id}`, {
    method: 'DELETE',
  });
};
