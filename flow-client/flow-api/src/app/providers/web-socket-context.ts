import { createContext, useContext } from 'react';
import type { Client } from '@stomp/stompjs';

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
