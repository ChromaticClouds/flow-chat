import { WebSocketProvider } from '@/app/providers/web-socket-provider';
import { ChatContainer } from '@/features/chat/components/chat-container';

export const Server = () => {
  return (
    <WebSocketProvider>
      <ChatContainer />
    </WebSocketProvider>
  );
};
