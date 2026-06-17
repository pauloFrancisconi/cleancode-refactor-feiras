'use client';

import { useState, useEffect, useCallback } from 'react';
import { Feira } from '../types/models';
import {
  fetchFeiras,
  addFeira,
  updateFeira,
  deleteFeira,
} from '../pages/aut/api/user/feiraservice';
import { getDeleteErrorMessage } from '../lib/errorHandler';

type FeiraInput = Pick<Feira, 'nome' | 'local' | 'descricao'>;

export const useFeiras = () => {
  const [feiras, setFeiras] = useState<Feira[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFeiras().then(setFeiras);
  }, []);

  const add = useCallback(async (data: FeiraInput) => {
    const nova = await addFeira(data);
    setFeiras((prev) => {
      const exists = prev.some((f) => f.id === nova.id);
      return exists ? prev : [...prev, nova];
    });
  }, []);

  const update = useCallback(async (id: number, data: FeiraInput) => {
    await updateFeira(id, data);
    setFeiras((prev) => prev.map((f) => (f.id === id ? { ...f, ...data } : f)));
  }, []);

  const remove = useCallback(async (id: number): Promise<boolean> => {
    try {
      await deleteFeira(id);
      setFeiras((prev) => prev.filter((f) => f.id !== id));
      return true;
    } catch (err) {
      setError(getDeleteErrorMessage(err, 'feira'));
      return false;
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { feiras, error, clearError, add, update, remove };
};
