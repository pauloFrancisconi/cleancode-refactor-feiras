'use client';

import { useState, useEffect, useCallback } from 'react';
import { Feirante } from '../types/models';
import {
  fetchFeirantes,
  addFeirante,
  updateFeirante,
  deleteFeirante,
} from '../pages/aut/api/user/feiranteservice';
import { getDeleteErrorMessage } from '../lib/errorHandler';

type FeiranteInput = Omit<Feirante, 'id'>;

export const useFeirantes = () => {
  const [feirantes, setFeirantes] = useState<Feirante[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFeirantes().then(setFeirantes);
  }, []);

  const add = useCallback(async (data: FeiranteInput) => {
    const novo = await addFeirante(data);
    setFeirantes((prev) => [...prev, novo]);
  }, []);

  const update = useCallback(async (id: number, data: FeiranteInput) => {
    await updateFeirante(id, data);
    setFeirantes((prev) => prev.map((f) => (f.id === id ? { ...f, ...data } : f)));
  }, []);

  const remove = useCallback(async (id: number): Promise<boolean> => {
    try {
      await deleteFeirante(id);
      setFeirantes((prev) => prev.filter((f) => f.id !== id));
      return true;
    } catch (err) {
      setError(getDeleteErrorMessage(err, 'feirante'));
      return false;
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { feirantes, error, clearError, add, update, remove };
};
