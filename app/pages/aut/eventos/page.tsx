'use client';

import { useState } from 'react';
import withAuth from '../../../hoc/withAuth';
import { useFeiras } from '../../../hooks/useFeiras';
import { useEventos } from '../../../hooks/useEventos';
import { Feira } from '../../../types/models';
import EventosTable from '../components/EventosTable';
import FeiraSelector from '../components/FeiraSelector';
import ModalAdicionarEvento from '../components/ModalAdicionarEvento';
import { ConfirmDialog, useConfirm } from '../../../components/ConfirmDialog';
import { Toast, useToast } from '../../../components/Toast';

const EventosPage = () => {
  const { feiras } = useFeiras();
  const [selectedFeira, setSelectedFeira] = useState<Feira | null>(null);
  const { eventos, error, clearError, add, remove } = useEventos(selectedFeira?.id ?? null);
  const { toast, showToast, hideToast } = useToast();
  const { confirmState, confirm, handleConfirm, handleCancel } = useConfirm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddEvento = async (data: Date) => {
    try {
      await add(data);
      setIsModalOpen(false);
    } catch {
      showToast('Ocorreu um erro ao adicionar o evento.', 'error');
    }
  };

  const handleDeleteEvento = async (eventoId: number) => {
    const ok = await confirm('Tem certeza que deseja excluir este evento?');
    if (!ok) return;
    const success = await remove(eventoId);
    if (!success && error) {
      showToast(error, 'error');
      clearError();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold mb-6">Gerenciar Eventos</h1>

      <div className="mb-4">
        <FeiraSelector
          feiras={feiras}
          selectedId={selectedFeira?.id ?? null}
          onChange={setSelectedFeira}
        />
      </div>

      {selectedFeira && (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold">{selectedFeira.nome}</h2>
            <p className="text-gray-700">{selectedFeira.descricao}</p>
          </div>

          <div className="mb-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Adicionar Evento
            </button>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Próximos Eventos</h2>
            <EventosTable eventos={eventos} onDelete={handleDeleteEvento} />
          </section>
        </>
      )}

      <ModalAdicionarEvento
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddEvento}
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

export default withAuth(EventosPage);
