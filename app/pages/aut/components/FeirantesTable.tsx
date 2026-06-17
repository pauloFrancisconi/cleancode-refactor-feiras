import React from 'react';
import { Feirante } from '../../../types/models';

interface FeirantesTableProps {
  feirantes: Feirante[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const FeirantesTable: React.FC<FeirantesTableProps> = ({ feirantes, onEdit, onDelete }) => (
  <table className="min-w-full bg-white border border-gray-300">
    <thead>
      <tr className="bg-gray-200">
        <th className="border px-4 py-2">Nome do Feirante</th>
        <th className="border px-4 py-2">Nome da Empresa</th>
        <th className="border px-4 py-2">CNPJ</th>
        <th className="border px-4 py-2">Telefone</th>
        <th className="border px-4 py-2">Email</th>
        <th className="border px-4 py-2">Feira ID</th>
        <th className="py-2 px-4 border-b">Opções</th>
      </tr>
    </thead>
    <tbody>
      {feirantes.map((feirante, index) => (
        <tr key={`${feirante.id}-${index}`}>
          <td className="border px-4 py-2">{feirante.nomeFeirante}</td>
          <td className="border px-4 py-2">{feirante.nomeEmpresa}</td>
          <td className="border px-4 py-2">{feirante.cnpj}</td>
          <td className="border px-4 py-2">{feirante.telefone}</td>
          <td className="border px-4 py-2">{feirante.email}</td>
          <td className="border px-4 py-2">{feirante.feiraId}</td>
          <td className="py-2 px-4 border-b flex justify-center space-x-2">
            <button
              onClick={() => onEdit(feirante.id)}
              className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
            >
              Editar
            </button>
            <button
              onClick={() => onDelete(feirante.id)}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Excluir
            </button>
          </td>
        </tr>
      ))}
      {feirantes.length === 0 && (
        <tr>
          <td colSpan={7} className="py-4 text-center text-gray-500">
            Nenhum feirante cadastrado.
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

export default FeirantesTable;
