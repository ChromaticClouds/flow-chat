import { api } from "@/services/api";
import { refreshAccessTokenSingleFlight } from "@/services/refresh-access-token-single-flight";
import { useAuthStore } from "@/features/auth/stores/use-auth-store";
import type { AfterResponseHook } from "ky";

export const afterResponse: AfterResponseHook[] = [
  async (request, options, response) => {
    // 401 이외의 응답 반환 시, 토큰 리프레시를 수행하지 않음
    if (response.status !== 401) return response;

    if (request.url.includes('auth/refresh')) {
      useAuthStore.getState().clear();
      return response;
    }

    // 이미 재시도한 요청이면 더 이상 토큰 리프레시를 수행하지 않음
    const alreadyRetried = (options as any).__retried === true;
    if (alreadyRetried) {
      useAuthStore.getState().clear();
      return response;
    }

    try {
      const token = await refreshAccessTokenSingleFlight();

      const retryRequest = request.clone();
      retryRequest.headers.set('Authorization', `Bearer ${token}`);

      return api(retryRequest, { ...(options as any), __retried: true });
    } catch (err) {
      useAuthStore.getState().clear();
      return response;
    }
  }
]