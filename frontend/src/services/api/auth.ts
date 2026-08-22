import { apiFetch } from './client';
import type { User, LoginCredentials, RegisterCredentials, AuthResponse } from '../../types/auth';

export const authService = {
  async register(data: RegisterCredentials): Promise<User> {
    const response = await apiFetch('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async login(data: LoginCredentials): Promise<AuthResponse> {
    const response = await apiFetch('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiFetch('/api/v1/auth/me', {
      method: 'GET',
    });
    return response.json();
  }
};
