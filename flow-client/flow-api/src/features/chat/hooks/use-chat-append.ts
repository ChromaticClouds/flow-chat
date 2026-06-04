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
import type { ChatMessage } from '@/features/chat/types';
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

          const firstPage = prev.pages[0];

          const nextFirst: ChatPage = {
            ...firstPage,
            content: [payload, ...firstPage.content],
            totalElements: firstPage.totalElements + 1,
          };

          return {
            ...prev,
            pages: prev.pages.map((p, i) => (i === 0 ? nextFirst : p)),
          };
        },
      );
    },
    [queryClient, roomId],
  );
};
