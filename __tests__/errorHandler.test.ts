import { getDeleteErrorMessage, INTEGRITY_ERROR_FRAGMENT } from '../app/lib/errorHandler';

describe('getDeleteErrorMessage', () => {
  it('returns integrity message for "feira" when error includes the fragment', () => {
    const error = new Error(`Erro na requisição: ${INTEGRITY_ERROR_FRAGMENT}`);
    const msg = getDeleteErrorMessage(error, 'feira');
    expect(msg).toMatch(/eventos ou feirantes/i);
  });

  it('returns integrity message for "evento"', () => {
    const error = new Error(`Erro na requisição: ${INTEGRITY_ERROR_FRAGMENT}`);
    const msg = getDeleteErrorMessage(error, 'evento');
    expect(msg).toMatch(/referências de feiras/i);
  });

  it('returns integrity message for "feirante"', () => {
    const error = new Error(`Erro na requisição: ${INTEGRITY_ERROR_FRAGMENT}`);
    const msg = getDeleteErrorMessage(error, 'feirante');
    expect(msg).toMatch(/referências associadas/i);
  });

  it('returns the error message when it is not an integrity error', () => {
    const error = new Error('Falha genérica');
    const msg = getDeleteErrorMessage(error, 'feira');
    expect(msg).toBe('Falha genérica');
  });

  it('returns generic message for non-Error values', () => {
    const msg = getDeleteErrorMessage('something weird', 'feira');
    expect(msg).toBe('Ocorreu um erro inesperado.');
  });
});
