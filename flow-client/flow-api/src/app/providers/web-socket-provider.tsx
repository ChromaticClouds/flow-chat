import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { useAuthStore } from '@/features/auth/stores/use-auth-store';

type StompSocketContext = {
  client: Client;
  isConnected: boolean;
};

export const WebSocketContext = createContext<StompSocketContext | null>(null);

export const useWebSocket = () => {
  const ctx = useContext(WebSocketContext);
  if (!ctx) throw new Error('WebSocketContext is not provided');
  return ctx;
};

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
    });
  }, []);

  // 소켓 연결과 같은 비동기 작업은 useEffect 내부에서 실행
  useEffect(() => {
    let alive = true;

    if (!accessToken) return setIsConnected(false);

    client.connectHeaders = { Authorization: `Bearer ${accessToken}` };

    client.onConnect = () => alive && setIsConnected(true);
    client.onDisconnect = () => alive && setIsConnected(false);
    client.onWebSocketClose = () => alive && setIsConnected(false);
    client.onStompError = () => alive && setIsConnected(false);

    client.activate();
    return () => {
      alive = false;
      client.deactivate();
    };
  }, [client, accessToken]);

  return (
    <WebSocketContext.Provider value={{ client, isConnected }}>
      {children}
    </WebSocketContext.Provider>
  );
};
