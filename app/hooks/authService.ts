import { API_URL } from '../config/env';
import { saveToken, getToken, removeToken } from '../lib/httpClient';

export { saveToken, getToken };

export const loginUser = async (credentials: { usuario: string; senha: string }) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Usuário ou senha inválidos.');
  }

  const data = await response.json();
  saveToken(data.content.token);
  return data;
};

export const logoutUser = () => {
  removeToken();
  window.location.href = '/pages/public/login';
};
