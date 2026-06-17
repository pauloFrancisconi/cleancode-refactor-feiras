export interface Feira {
  id: number;
  nome: string;
  local: string;
  descricao: string;
  data?: Date;
  imagemId?: number;
}

export interface Evento {
  id: number;
  data: Date;
  feiraId?: number;
}

export interface Feirante {
  id: number;
  nomeFeirante: string;
  nomeEmpresa: string;
  cnpj: string;
  telefone: string;
  email: string;
  feiraId: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  total: number;
  hasNext: boolean;
  content: T[];
}
