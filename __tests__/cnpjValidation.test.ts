/**
 * Tests for the CNPJ validation logic extracted from ModalAdicionarFeirante.
 * The function is replicated here since it is not exported from the component.
 */
const isCNPJValid = (cnpj: string): boolean => {
  const digits = cnpj.replace(/[^\d]+/g, '');
  return digits.length === 14;
};

describe('isCNPJValid', () => {
  it('accepts a raw 14-digit CNPJ', () => {
    expect(isCNPJValid('12345678000195')).toBe(true);
  });

  it('accepts a formatted CNPJ (with dots, slash, dash)', () => {
    expect(isCNPJValid('12.345.678/0001-95')).toBe(true);
  });

  it('rejects a CNPJ with fewer than 14 digits', () => {
    expect(isCNPJValid('1234567800019')).toBe(false);
  });

  it('rejects an empty string', () => {
    expect(isCNPJValid('')).toBe(false);
  });

  it('rejects a CNPJ with only letters', () => {
    expect(isCNPJValid('ABCDEFGHIJKLMN')).toBe(false);
  });
});
