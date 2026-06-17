import { addEvento, fetchEventos, deleteEvento } from '../app/pages/aut/api/user/eventoservice';

jest.mock('../app/lib/httpClient', () => ({
  getToken: () => 'fake-token',
  authenticatedFetch: jest.fn(),
}));

import { authenticatedFetch } from '../app/lib/httpClient';
const mockedFetch = authenticatedFetch as jest.MockedFunction<typeof authenticatedFetch>;

beforeEach(() => mockedFetch.mockReset());

describe('addEvento', () => {
  it('uses the id returned by the API (not Date.now)', async () => {
    const apiResponse = { id: 42, data: '2025-03-15' };
    mockedFetch.mockResolvedValueOnce(apiResponse);

    const result = await addEvento({ data: new Date('2025-03-15'), feiraId: 1 });

    expect(result.id).toBe(42);
    expect(result.feiraId).toBe(1);
    // Ensures Date.now() was NOT used as id
    expect(result.id).not.toBeGreaterThan(1_000_000_000_000);
  });

  it('propagates errors from the API', async () => {
    mockedFetch.mockRejectedValueOnce(new Error('API error'));
    await expect(addEvento({ data: new Date(), feiraId: 1 })).rejects.toThrow('API error');
  });
});

describe('fetchEventos', () => {
  it('maps content array and attaches feiraId', async () => {
    mockedFetch.mockResolvedValueOnce({
      content: [{ id: 10, data: '2025-05-01' }],
    });

    const result = await fetchEventos(7);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(10);
    expect(result[0].feiraId).toBe(7);
    expect(result[0].data).toBeInstanceOf(Date);
  });

  it('returns empty array when API fails', async () => {
    mockedFetch.mockRejectedValueOnce(new Error('fail'));
    const result = await fetchEventos(1);
    expect(result).toEqual([]);
  });
});

describe('deleteEvento', () => {
  it('calls DELETE with the correct path', async () => {
    mockedFetch.mockResolvedValueOnce(null);
    await deleteEvento(3, 99);
    expect(mockedFetch).toHaveBeenCalledWith(
      '/feiras/3/eventos/evento/99',
      expect.objectContaining({ method: 'DELETE' }),
    );
  });
});
