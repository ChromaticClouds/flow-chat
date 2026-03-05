import { useMemo } from 'react';
import { useWebSocket } from '@/app/providers/web-socket-provider';
import { createSocketApi } from '@/socket/api/create-socket-api';

export const useSocketApi = () => {
  const { client, isConnected } = useWebSocket();

  const api = useMemo(() => createSocketApi(client), [client]);

  return { api, isConnected };
};
