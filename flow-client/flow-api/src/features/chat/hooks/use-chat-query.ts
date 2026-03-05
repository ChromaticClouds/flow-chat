import { getMessageList } from '@/features/chat/api/chat-api';
import { messagesKey } from '@/features/chat/data/message-key';
import { useInfiniteQuery } from '@tanstack/react-query';

export const useChatQuery = (roomId?: string) => {
  return useInfiniteQuery({
    queryKey: roomId ? messagesKey(roomId) : ['chat', 'messages', 'none'],
    queryFn: ({ pageParam }) => getMessageList(roomId!, pageParam),
    enabled: !!roomId,
    staleTime: 30_000,
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      lastPage.isLast ? undefined : lastPage.number + 1,
  });
};
