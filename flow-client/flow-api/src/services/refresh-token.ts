import { api } from '@/services/api';

export const refreshToken = () =>
  api.get('auth/refresh', { retry: 0 }).json<{ accessToken: string }>();
