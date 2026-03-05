import type { AuthResponse, LoginRequest, RegisterRequest } from '@/features/auth/types';
import { api } from '@/services/api';

export const registerApi = (value: RegisterRequest) =>
  api.post('auth/register', { json: value }).json<AuthResponse>();

export const loginApi = (value: LoginRequest) =>
  api.post('auth/login', { json: value }).json<AuthResponse>();