import React from 'react';
import { Feira } from '../../../types/models';

interface FeirasTableProps {
  feiras: Feira[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const FeirasTable: React.FC<FeirasTableProps> = ({ feiras, onEdit, onDelete }) => (
  <table className="min-w-full bg-white border border-gray-300">
    <thead>
      <tr className="bg-gray-200">
        <th className="py-2 px-4 border-b">Nome</th>
        <th className="py-2 px-4 border-b">Local</th>
        <th className="py-2 px-4 border-b">Opções</th>
      </tr>
    </thead>
    <tbody>
      {feiras.length > 0 ? (
        feiras.map((feira, index) => (
          <tr key={`${feira.id}-${index}`} className="text-center">
            <td className="py-2 px-4 border-b">{feira.nome}</td>
            <td className="py-2 px-4 border-b">{feira.local}</td>
            <td className="py-2 px-4 border-b">
              <button
                onClick={() => onEdit(feira.id)}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => onDelete(feira.id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Deletar
              </button>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={3} className="py-4 text-center">
            Nenhuma feira cadastrada.
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

export default FeirasTable;
