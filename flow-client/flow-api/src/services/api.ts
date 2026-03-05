import ky from 'ky';

import { useAuthStore } from '@/features/auth/stores/use-auth-store';
import { afterResponse } from '@/services/after-response';

export const api = ky.create({
  prefixUrl: import.meta.env.VITE_SERVER_URL,
  timeout: 30000,
  credentials: 'include',
  hooks: {
    beforeRequest: [
      (request) => {
        const token = useAuthStore.getState().accessToken;
        request.headers.set('Authorization', `Bearer ${token}`);
      },
    ],
    afterResponse,
  },
});
