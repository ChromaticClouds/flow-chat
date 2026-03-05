import { useAuthStore } from '@/features/auth/stores/use-auth-store';
import { refreshAccessTokenSingleFlight } from '@/services/refresh-access-token-single-flight';

export const authBootLoader = async () => {
  const token = useAuthStore.getState().accessToken;

  const authenticated = token
    ? Promise.resolve(true)
    : refreshAccessTokenSingleFlight()
        .then((newToken) => !!newToken)
        .catch(() => false);

  return { authenticated };
};
