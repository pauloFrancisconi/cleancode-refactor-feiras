'use client';

import { useState } from 'react';
import withAuth from '../../../hoc/withAuth';
import { useFeiras } from '../../../hooks/useFeiras';
import { Feira } from '../../../types/models';
import FeirasTable from '../components/FeirasTable';
import ModalAdicionarFeira from '../components/ModalAdicionarFeira';
import { ConfirmDialog, useConfirm } from '../../../components/ConfirmDialog';
import { Toast, useToast } from '../../../components/Toast';

type FeiraInput = Pick<Feira, 'nome' | 'local' | 'descricao'>;

const FeirasPage = () => {
  const { feiras, error, clearError, add, update, remove } = useFeiras();
  const { toast, showToast, hideToast } = useToast();
  const { confirmState, confirm, handleConfirm, handleCancel } = useConfirm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFeira, setEditingFeira] = useState<Feira | null>(null);

  const handleEdit = (id: number) => {
    const feira = feiras.find((f) => f.id === id) ?? null;
    setEditingFeira(feira);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (data: FeiraInput) => {
    try {
      if (editingFeira) {
        await update(editingFeira.id, data);
      } else {
        await add(data);
      }
    } catch {
      showToast('Ocorreu um erro ao salvar a feira.', 'error');
    } finally {
      setIsModalOpen(false);
      setEditingFeira(null);
    }
  };

  const handleDelete = async (id: number) => {
    const ok = await confirm('Tem certeza que deseja excluir esta feira?');
    if (!ok) return;
    const success = await remove(id);
    if (!success && error) {
      showToast(error, 'error');
      clearError();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold mb-6">Gerenciar Feiras</h1>

      <div className="mb-4">
        <button
          onClick={() => {
            setEditingFeira(null);
            setIsModalOpen(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Adicionar Feira
        </button>
      </div>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Próximas Feiras</h2>
        <FeirasTable feiras={feiras} onEdit={handleEdit} onDelete={handleDelete} />
      </section>

      <ModalAdicionarFeira
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingFeira(null);
        }}
        onSubmit={handleModalSubmit}
        feira={
          editingFeira
            ? {
                nome: editingFeira.nome,
                local: editingFeira.local,
                descricao: editingFeira.descricao,
              }
            : undefined
        }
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

export default withAuth(FeirasPage);
