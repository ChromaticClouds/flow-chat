/**
 * Utils
 */
import { messagesKey } from '@/features/chat/data/message-key';

/**
 * Hooks
 */
import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

/**
 * Types
 */
import type { InfiniteData } from '@tanstack/react-query';
import type { EventPayload } from '@/socket/types/socket-routes';
import type { ChatMessage } from '@/features/chat/types/chat-message';
import type { PageResponse } from '@/types';

type ChatPage = PageResponse<ChatMessage>;

export const useChatAppend = (roomId?: string) => {
  const queryClient = useQueryClient();

  return useCallback(
    (payload: EventPayload<'chat.message'> | null) => {
      if (!roomId || !payload) return;
      if (payload.roomId !== roomId) return;

      queryClient.setQueryData<InfiniteData<ChatPage>>(
        messagesKey(roomId),
        (prev) => {
          if (!prev) return prev;

          const exists = prev.pages.some((p) =>
            p.content.some((m) => m.id === payload.id),
          );
          if (exists) return prev;

          const lastIndex = prev.pages.length - 1;
          const lastPage = prev.pages[lastIndex];

          const nextLast: ChatPage = {
            ...lastPage,
            content: [...lastPage.content, payload],
            totalElements: lastPage.totalElements + 1,
          };

          return {
            ...prev,
            pages: prev.pages.map((p, i) => (i === lastIndex ? nextLast : p)),
          };
        },
      );
    },
    [queryClient, roomId],
  );
};
