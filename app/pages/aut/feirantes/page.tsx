'use client';

import { useState } from 'react';
import withAuth from '../../../hoc/withAuth';
import { useFeirantes } from '../../../hooks/useFeirantes';
import { Feirante } from '../../../types/models';
import FeirantesTable from '../components/FeirantesTable';
import ModalAdicionarFeirante from '../components/ModalAdicionarFeirante';
import { ConfirmDialog, useConfirm } from '../../../components/ConfirmDialog';
import { Toast, useToast } from '../../../components/Toast';

type FeiranteInput = Omit<Feirante, 'id'>;

const FeirantesPage = () => {
  const { feirantes, error, clearError, add, update, remove } = useFeirantes();
  const { toast, showToast, hideToast } = useToast();
  const { confirmState, confirm, handleConfirm, handleCancel } = useConfirm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFeirante, setEditingFeirante] = useState<Feirante | null>(null);

  const handleEdit = (id: number) => {
    const feirante = feirantes.find((f) => f.id === id) ?? null;
    setEditingFeirante(feirante);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (data: FeiranteInput) => {
    try {
      if (editingFeirante) {
        await update(editingFeirante.id, data);
      } else {
        await add(data);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao salvar feirante.';
      showToast(msg, 'error');
    } finally {
      setIsModalOpen(false);
      setEditingFeirante(null);
    }
  };

  const handleDelete = async (id: number) => {
    const ok = await confirm('Tem certeza que deseja excluir este feirante?');
    if (!ok) return;
    const success = await remove(id);
    if (!success && error) {
      showToast(error, 'error');
      clearError();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold mb-6">Gerenciar Feirantes</h1>

      <div className="mb-4">
        <button
          onClick={() => {
            setEditingFeirante(null);
            setIsModalOpen(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Adicionar Feirante
        </button>
      </div>

      <FeirantesTable feirantes={feirantes} onEdit={handleEdit} onDelete={handleDelete} />

      <ModalAdicionarFeirante
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingFeirante(null);
        }}
        onSubmit={handleModalSubmit}
        feirante={editingFeirante ?? undefined}
      />

      {confirmState && (
        <ConfirmDialog
          message={confirmState.message}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
    </div>
  );
};

export default withAuth(FeirantesPage);
