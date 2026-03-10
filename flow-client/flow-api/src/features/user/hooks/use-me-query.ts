import { useAuthStore } from "@/features/auth/stores/use-auth-store"
import { meApi } from "@/features/user/api";
import { useQuery } from "@tanstack/react-query";

export const useMeQuery = () => {
  const accessToken = useAuthStore((s) => s.accessToken);

  return useQuery({
    queryKey: ['me'],
    queryFn: meApi,
    enabled: !!accessToken,
    staleTime: Infinity,
    retry: false,
  })
}