import { ChatMessageItem } from '@/features/chat/components/chat-message-item';
import type { ChatMessage } from '@/features/chat/types';
import { useMeQuery } from '@/features/user/hooks/use-me-query';

type ChatMessageListProps = {
  messages: ChatMessage[];
  observerRef?: React.RefObject<HTMLDivElement | null>;
};

export const ChatMessageList = ({
  messages,
  observerRef,
}: ChatMessageListProps) => {
  const { data: me } = useMeQuery();

  return (
    <>
      <div ref={observerRef} />
      <ul className="flex flex-col-reverse gap-6">
        {messages.map((message) => (
          <ChatMessageItem key={message.id} me={me} message={message} />
        ))}
      </ul>
    </>
  );
};
