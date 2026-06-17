import { Evento } from '../../../../types/models';
import { authenticatedFetch } from './apiService';

export const addEvento = async (evento: { data: Date; feiraId: number }): Promise<Evento> => {
  const data = await authenticatedFetch(`/feiras/${evento.feiraId}/eventos`, {
    method: 'POST',
    body: JSON.stringify({ data: evento.data.toISOString().split('T')[0] }),
  });

  return {
    id: data.id,
    data: new Date(data.data),
    feiraId: evento.feiraId,
  };
};

export const fetchEventos = async (
  feiraId: number,
  page = 0,
  size = 10,
  sort = 'id',
): Promise<Evento[]> => {
  try {
    const data = await authenticatedFetch(
      `/feiras/${feiraId}/eventos?page=${page}&size=${size}&sort=${sort}`,
    );

    if (!data || !Array.isArray(data.content)) {
      return [];
    }

    return data.content.map((evento: { id: number; data: string }) => ({
      id: evento.id,
      data: new Date(evento.data),
      feiraId,
    }));
  } catch {
    return [];
  }
};

export const deleteEvento = async (feiraId: number, eventoId: number): Promise<void> => {
  await authenticatedFetch(`/feiras/${feiraId}/eventos/evento/${eventoId}`, {
    method: 'DELETE',
  });
};
