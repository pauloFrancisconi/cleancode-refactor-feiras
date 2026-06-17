import { getToken, saveToken, removeToken, authenticatedFetch } from '../app/lib/httpClient';

// jsdom provides a real document.cookie implementation — no mocking needed
const mockFetch = jest.fn();
global.fetch = mockFetch;

const clearCookies = () => {
  // Expire every existing cookie so the jar starts clean
  document.cookie.split(';').forEach((c) => {
    const name = c.trim().split('=')[0];
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });
};

beforeEach(() => {
  clearCookies();
  mockFetch.mockReset();
});

describe('getToken / saveToken / removeToken', () => {
  it('returns null when no token cookie is set', () => {
    expect(getToken()).toBeNull();
  });

  it('returns the token after saveToken is called', () => {
    saveToken('abc123');
    expect(getToken()).toBe('abc123');
  });

  it('returns null after removeToken is called', () => {
    saveToken('abc123');
    removeToken();
    expect(getToken()).toBeNull();
  });
});

describe('authenticatedFetch', () => {
  it('throws when no token is present', async () => {
    await expect(authenticatedFetch('/test')).rejects.toThrow('Token não encontrado');
  });

  it('calls fetch with the correct URL and Authorization header', async () => {
    saveToken('tok-test');
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ success: true }),
    });

    await authenticatedFetch('/feiras');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/feiras'),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer tok-test' }),
      }),
    );
  });

  it('throws with status and message on non-ok response', async () => {
    saveToken('tok-test');
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
      text: async () => JSON.stringify({ message: 'Feira não encontrada' }),
      headers: { get: () => 'application/json' },
    });

    await expect(authenticatedFetch('/feiras/999')).rejects.toThrow('404 - Feira não encontrada');
  });

  it('returns null for responses with no JSON content-type (e.g. DELETE)', async () => {
    saveToken('tok-test');
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => null },
    });

    const result = await authenticatedFetch('/feiras/1', { method: 'DELETE' });
    expect(result).toBeNull();
  });
});
