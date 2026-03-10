import { WebSocketProvider } from '@/app/providers/web-socket-provider';
import { ChatContainer } from '@/features/chat/components/chat-container';
import { ChatContent } from '@/features/chat/components/chat-content';
import { ChatFooter } from '@/features/chat/components/chat-footer';
import { ChatHeader } from '@/features/chat/components/chat-header';

export const Server = () => {
  return (
    <WebSocketProvider>
      <ChatContainer>
        <ChatHeader />
        <ChatContent />
        <ChatFooter />
      </ChatContainer>
    </WebSocketProvider>
  );
};
