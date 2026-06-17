export const INTEGRITY_ERROR_FRAGMENT = '400 - Erro de integridade';

const INTEGRITY_MESSAGES: Record<string, string> = {
  feira: 'Não foi possível excluir a feira pois ela possui eventos ou feirantes relacionados.',
  evento: 'Não foi possível excluir o evento pois ele possui referências de feiras.',
  feirante: 'Não foi possível excluir o feirante pois ele possui referências associadas.',
};

export const getDeleteErrorMessage = (
  error: unknown,
  entity: keyof typeof INTEGRITY_MESSAGES,
): string => {
  if (error instanceof Error) {
    if (error.message.includes(INTEGRITY_ERROR_FRAGMENT)) {
      return (
        INTEGRITY_MESSAGES[entity] ??
        'Não foi possível excluir o registro pois ele possui dependências.'
      );
    }
    return error.message;
  }
  return 'Ocorreu um erro inesperado.';
};
