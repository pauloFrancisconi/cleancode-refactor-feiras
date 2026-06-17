import { API_URL } from '../../config/env';
import { Feira, Evento, ApiResponse } from '../../types/models';

export type { Feira, Evento };

export const fetchPublicFeiras = async (): Promise<Feira[]> => {
  const response = await fetch(`${API_URL}/feiras`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  const data: ApiResponse<Feira> = await response.json();

  if (!data.success) {
    throw new Error(`Erro ao buscar feiras: ${data.message}`);
  }

  return data.content.map((feira) => ({
    ...feira,
    data: feira.data ? new Date(feira.data) : undefined,
  }));
};

export const fetchPublicEventosByFeiraId = async (feiraId: number): Promise<Evento[]> => {
  const response = await fetch(`${API_URL}/feiras/${feiraId}/eventos`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  const data: ApiResponse<Evento> = await response.json();

  if (!data.success) {
    throw new Error(`Erro ao buscar eventos da feira ${feiraId}: ${data.message}`);
  }

  return data.content.map((evento) => ({
    ...evento,
    data: new Date(evento.data),
    feiraId,
  }));
};
