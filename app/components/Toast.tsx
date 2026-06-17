'use client';

import { useState, useCallback } from 'react';

export type ToastType = 'error' | 'success' | 'info';

interface ToastState {
  message: string;
  type: ToastType;
}

export const useToast = () => {
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const hideToast = useCallback(() => setToast(null), []);

  return { toast, showToast, hideToast };
};

interface ToastProps {
  message: string;
  type?: ToastType;
  onClose: () => void;
}

const colorMap: Record<ToastType, string> = {
  error: 'bg-red-600',
  success: 'bg-green-600',
  info: 'bg-blue-600',
};

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => (
  <div
    className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded px-5 py-3 text-white shadow-lg ${colorMap[type]}`}
  >
    <span>{message}</span>
    <button onClick={onClose} className="font-bold hover:opacity-75">
      ×
    </button>
  </div>
);
