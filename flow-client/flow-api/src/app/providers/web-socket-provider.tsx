import { useEffect, useMemo, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { WebSocketContext } from '@/app/providers/web-socket-context';
import { useAuthStore } from '@/features/auth/stores/use-auth-store';

export const WebSocketProvider = ({ children }: React.PropsWithChildren) => {
  const [isConnected, setIsConnected] = useState(false);

  const accessToken = useAuthStore((s) => s.accessToken);

  const client = useMemo(() => {
    return new Client({
      webSocketFactory: () =>
        new SockJS(`${import.meta.env.VITE_SERVER_URL}/ws`),
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      connectHeaders: accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : undefined,
      onConnect: () => setIsConnected(true),
      onDisconnect: () => setIsConnected(false),
      onWebSocketClose: () => setIsConnected(false),
      onStompError: () => setIsConnected(false),
    });
  }, [accessToken]);

  const effectiveIsConnected = accessToken
    ? isConnected && client.connected
    : false;

  // 소켓 연결과 같은 비동기 작업은 useEffect 내부에서 실행
  useEffect(() => {
    setIsConnected(false);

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
