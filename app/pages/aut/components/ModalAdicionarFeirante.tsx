import React, { useState, useEffect } from 'react';
import { Feirante } from '../../../types/models';

type FeiranteInput = Omit<Feirante, 'id'>;

interface ModalAdicionarFeiranteProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FeiranteInput) => void;
  feirante?: Feirante;
}

const isCNPJValid = (cnpj: string): boolean => {
  const digits = cnpj.replace(/[^\d]+/g, '');
  return digits.length === 14;
};

const EMPTY: FeiranteInput = {
  nomeFeirante: '',
  nomeEmpresa: '',
  cnpj: '',
  telefone: '',
  email: '',
  feiraId: 0,
};

const ModalAdicionarFeirante: React.FC<ModalAdicionarFeiranteProps> = ({
  isOpen,
  onClose,
  onSubmit,
  feirante,
}) => {
  const [form, setForm] = useState<FeiranteInput>(EMPTY);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setForm(feirante ? { ...feirante } : EMPTY);
      setError('');
    }
  }, [isOpen, feirante]);

  const handleClose = () => {
    setForm(EMPTY);
    setError('');
    onClose();
  };

  const handleChange = (field: keyof FeiranteInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = field === 'feiraId' ? Number(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const { nomeFeirante, nomeEmpresa, cnpj, telefone, email, feiraId } = form;
    if (!nomeFeirante || !nomeEmpresa || !cnpj || !telefone || !email || !feiraId) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    if (!isCNPJValid(cnpj)) {
      setError('O CNPJ informado é inválido. Por favor, verifique e tente novamente.');
      return;
    }
    setError('');
    onSubmit(form);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">
          {feirante ? 'Editar Feirante' : 'Adicionar Feirante'}
        </h2>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        {(
          [
            { label: 'Nome do Feirante', field: 'nomeFeirante', type: 'text' },
            { label: 'Nome da Empresa', field: 'nomeEmpresa', type: 'text' },
            { label: 'CNPJ', field: 'cnpj', type: 'text' },
            { label: 'Telefone', field: 'telefone', type: 'text' },
            { label: 'Email', field: 'email', type: 'email' },
            { label: 'Feira ID', field: 'feiraId', type: 'number' },
          ] as const
        ).map(({ label, field, type }) => (
          <div className="mb-4" key={field}>
            <label className="block text-gray-700">{label}</label>
            <input
              type={type}
              className="w-full px-4 py-2 border rounded"
              value={form[field]}
              onChange={handleChange(field)}
            />
          </div>
        ))}

        <div className="flex justify-end space-x-4">
          <button
            onClick={handleClose}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            {feirante ? 'Atualizar' : 'Adicionar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalAdicionarFeirante;
