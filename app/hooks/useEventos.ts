'use client';

import { useState, useEffect, useCallback } from 'react';
import { Evento } from '../types/models';
import { fetchEventos, addEvento, deleteEvento } from '../pages/aut/api/user/eventoservice';
import { getDeleteErrorMessage } from '../lib/errorHandler';

export const useEventos = (feiraId: number | null) => {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (feiraId === null) {
      setEventos([]);
      return;
    }
    fetchEventos(feiraId).then(setEventos);
  }, [feiraId]);

  const add = useCallback(
    async (data: Date) => {
      if (feiraId === null) return;
      const novo = await addEvento({ data, feiraId });
      setEventos((prev) => [...prev, { ...novo, data: new Date(novo.data) }]);
    },
    [feiraId],
  );

  const remove = useCallback(
    async (eventoId: number): Promise<boolean> => {
      if (feiraId === null) return false;
      try {
        await deleteEvento(feiraId, eventoId);
        setEventos((prev) => prev.filter((e) => e.id !== eventoId));
        return true;
      } catch (err) {
        setError(getDeleteErrorMessage(err, 'evento'));
        return false;
      }
    },
    [feiraId],
  );

  const clearError = useCallback(() => setError(null), []);

  return { eventos, error, clearError, add, remove };
};
