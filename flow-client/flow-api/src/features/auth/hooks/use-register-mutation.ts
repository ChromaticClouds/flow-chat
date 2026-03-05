import { registerApi } from '@/features/auth/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { AuthResponse, RegisterRequest } from '@/features/auth/types';
import { toast } from 'sonner';
import { useAuthStore } from '@/features/auth/stores/use-auth-store';
import { useNavigate } from 'react-router-dom';
import type { HTTPError } from 'ky';

export const useRegisterMutation = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, HTTPError, RegisterRequest>({
    mutationFn: (value) => registerApi(value),
    onSuccess: (data) => {
      const { message, accessToken, user } = data;
      queryClient.setQueryData(['me'], user);
      useAuthStore.getState().setAccessToken(accessToken);
      toast.success(message);
      navigate('/channels/123');
    },
    onError: async (err) => {
      console.error(await err.response.json());
    },
  });
};
