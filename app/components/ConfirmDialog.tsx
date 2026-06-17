'use client';

import { useState, useCallback } from 'react';

interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ message, onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div className="w-full max-w-sm rounded bg-white p-6 shadow-lg">
      <p className="mb-6 text-gray-800">{message}</p>
      <div className="flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="rounded bg-gray-400 px-4 py-2 text-white hover:bg-gray-500"
        >
          Cancelar
        </button>
        <button
          onClick={onConfirm}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Confirmar
        </button>
      </div>
    </div>
  </div>
);

interface ConfirmState {
  message: string;
  resolve: (value: boolean) => void;
}

export const useConfirm = () => {
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);

  const confirm = useCallback((message: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setConfirmState({ message, resolve });
    });
  }, []);

  const handleConfirm = useCallback(() => {
    confirmState?.resolve(true);
    setConfirmState(null);
  }, [confirmState]);

  const handleCancel = useCallback(() => {
    confirmState?.resolve(false);
    setConfirmState(null);
  }, [confirmState]);

  return { confirmState, confirm, handleConfirm, handleCancel };
};
