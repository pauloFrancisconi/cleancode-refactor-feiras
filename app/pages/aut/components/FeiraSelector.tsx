import React from 'react';
import { Feira } from '../../../types/models';

interface FeiraSelectorProps {
  feiras: Feira[];
  selectedId: number | null;
  onChange: (feira: Feira | null) => void;
}

const FeiraSelector: React.FC<FeiraSelectorProps> = ({ feiras, selectedId, onChange }) => (
  <select
    className="px-4 py-2 border rounded"
    value={selectedId ?? ''}
    onChange={(e) => {
      const id = Number(e.target.value);
      onChange(feiras.find((f) => f.id === id) ?? null);
    }}
  >
    <option value="" disabled>
      Selecione uma feira
    </option>
    {feiras.map((feira) => (
      <option key={feira.id} value={feira.id}>
        {feira.nome}
      </option>
    ))}
  </select>
);

export default FeiraSelector;
