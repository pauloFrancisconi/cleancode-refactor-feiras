import React from 'react';
import { Evento } from '../../../types/models';

interface EventosTableProps {
  eventos: Evento[];
  onDelete: (id: number) => void;
}

const EventosTable: React.FC<EventosTableProps> = ({ eventos, onDelete }) => (
  <table className="min-w-full bg-white border border-gray-300">
    <thead>
      <tr className="bg-gray-200">
        <th className="py-2 px-4 border-b">Data</th>
        <th className="py-2 px-4 border-b">Opções</th>
      </tr>
    </thead>
    <tbody>
      {eventos.length > 0 ? (
        eventos.map((evento) => (
          <tr key={evento.id} className="text-center">
            <td className="py-2 px-4 border-b">{evento.data.toLocaleDateString()}</td>
            <td className="py-2 px-4 border-b">
              <button
                onClick={() => onDelete(evento.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Excluir
              </button>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={2} className="py-4 text-center text-gray-500">
            Nenhum evento encontrado.
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

export default EventosTable;
