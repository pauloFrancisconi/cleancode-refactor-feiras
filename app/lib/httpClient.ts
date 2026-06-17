import { API_URL } from '../config/env';

const TOKEN_COOKIE_NAME = 'token';

export const saveToken = (token: string) => {
  document.cookie = `${TOKEN_COOKIE_NAME}=${token}; path=/; samesite=strict;`;
};

export const getToken = (): string | null => {
  const name = `${TOKEN_COOKIE_NAME}=`;
  const decodedCookie = decodeURIComponent(document.cookie);
  const cookies = decodedCookie.split(';');

  for (const cookie of cookies) {
    const trimmed = cookie.trim();
    if (trimmed.startsWith(name)) {
      return trimmed.substring(name.length);
    }
  }

  return null;
};

export const removeToken = () => {
  document.cookie = `${TOKEN_COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export const authenticatedFetch = async (path: string, options: RequestInit = {}) => {
  const token = getToken();

  if (!token) {
    throw new Error('Token não encontrado. Faça login novamente.');
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const responseText = await response.text();
    let errorData: { message?: string } = {};

    try {
      errorData = responseText ? JSON.parse(responseText) : {};
    } catch {
      errorData = { message: 'Erro desconhecido ao processar a resposta' };
    }

    throw new Error(
      `Erro na requisição: ${response.status} - ${errorData.message || response.statusText}`,
    );
  }

  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }

  return null;
};
