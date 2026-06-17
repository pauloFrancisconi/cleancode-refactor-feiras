import { Feira } from '../../../../types/models';
import { authenticatedFetch } from './apiService';

type FeiraInput = Pick<Feira, 'nome' | 'local' | 'descricao'>;

export const fetchFeiras = async (): Promise<Feira[]> => {
  try {
    const data = await authenticatedFetch('/feiras');
    return data?.content ?? [];
  } catch {
    return [];
  }
};

export const addFeira = async (feira: FeiraInput): Promise<Feira> => {
  return authenticatedFetch('/feiras', {
    method: 'POST',
    body: JSON.stringify(feira),
  });
};

export const updateFeira = async (id: number, data: FeiraInput): Promise<Feira> => {
  return authenticatedFetch(`/feiras/feira/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const deleteFeira = async (id: number): Promise<void> => {
  await authenticatedFetch(`/feiras/feira/${id}`, {
    method: 'DELETE',
  });
};
