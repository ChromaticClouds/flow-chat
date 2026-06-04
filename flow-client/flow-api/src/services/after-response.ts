import { api } from "@/services/api";
import { refreshAccessTokenSingleFlight } from "@/services/refresh-access-token-single-flight";
import { useAuthStore } from "@/features/auth/stores/use-auth-store";
import type { AfterResponseHook } from "ky";

type RetriableOptions = Parameters<AfterResponseHook>[1] & {
  __retried?: boolean;
};

export const afterResponse: AfterResponseHook[] = [
  async (request, options, response) => {
    // 401 이외의 응답 반환 시, 토큰 리프레시를 수행하지 않음
    if (response.status !== 401) return response;

    if (request.url.includes('auth/refresh')) {
      useAuthStore.getState().clear();
      return response;
    }

    // 이미 재시도한 요청이면 더 이상 토큰 리프레시를 수행하지 않음
    const retryOptions = options as RetriableOptions;
    const alreadyRetried = retryOptions.__retried === true;
    if (alreadyRetried) {
      useAuthStore.getState().clear();
      return response;
    }

    try {
      const token = await refreshAccessTokenSingleFlight();

      const retryRequest = request.clone();
      retryRequest.headers.set('Authorization', `Bearer ${token}`);

      const nextOptions: RetriableOptions = {
        ...retryOptions,
        __retried: true,
      };

      return api(retryRequest, nextOptions);
    } catch {
      useAuthStore.getState().clear();
      return response;
    }
  }
]
