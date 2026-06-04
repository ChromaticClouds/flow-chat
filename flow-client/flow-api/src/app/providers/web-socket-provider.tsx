import { useEffect, useMemo, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { WebSocketContext } from '@/app/providers/web-socket-context';
import { useAuthStore } from '@/features/auth/stores/use-auth-store';

export const WebSocketProvider = ({ children }: React.PropsWithChildren) => {
  const [connectedClient, setConnectedClient] = useState<Client | null>(null);

  const accessToken = useAuthStore((s) => s.accessToken);

  const client = useMemo(() => {
    const nextClient = new Client({
      webSocketFactory: () =>
        new SockJS(`${import.meta.env.VITE_SERVER_URL}/ws`),
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      connectHeaders: accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : undefined,
      onConnect: () => setConnectedClient(nextClient),
      onDisconnect: () =>
        setConnectedClient((currentClient) =>
          currentClient === nextClient ? null : currentClient,
        ),
      onWebSocketClose: () =>
        setConnectedClient((currentClient) =>
          currentClient === nextClient ? null : currentClient,
        ),
      onStompError: () =>
        setConnectedClient((currentClient) =>
          currentClient === nextClient ? null : currentClient,
        ),
    });

    return nextClient;
  }, [accessToken]);

  const effectiveIsConnected = accessToken
    ? connectedClient === client && client.connected
    : false;

  // 소켓 연결과 같은 비동기 작업은 useEffect 내부에서 실행
  useEffect(() => {
    if (!accessToken) return;

    client.activate();
    return () => {
      client.deactivate();
    };
  }, [client, accessToken]);

  return (
    <WebSocketContext.Provider value={{ client, isConnected: effectiveIsConnected }}>
      {children}
    </WebSocketContext.Provider>
  );
};
