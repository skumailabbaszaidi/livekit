import { apiClient } from './client';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const res = await apiClient.post('/api/auth/login', { email, password });
  // Handle both { token, user } and { data: { token, user } }
  return res.data.data ?? res.data;
};

export const register = async (
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const res = await apiClient.post('/api/auth/register', { name, email, password });
  return res.data.data ?? res.data;
};

export const getMe = async (): Promise<User> => {
  const res = await apiClient.get('/api/auth/me');
  return res.data.data ?? res.data;
};
