import { useAuthStore } from '@/features/auth/stores/use-auth-store';
import { refreshToken } from '@/services/refresh-token';

let refreshPromise: string | null = null;

export const refreshAccessTokenSingleFlight = async (): Promise<string> => {
  if (!refreshPromise) {
    try {
      const { accessToken } = await refreshToken();
      useAuthStore.getState().setAccessToken(accessToken);
      refreshPromise = accessToken;
    } catch (err) {
      useAuthStore.getState().clear();
      refreshPromise = null;
      throw err;
    }
  }

  return refreshPromise;
};
