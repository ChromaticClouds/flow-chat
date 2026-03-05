import type { ChatMessage } from '@/features/chat/types/chat-message';
import { api } from '@/services/api';
import type { PageResponse } from '@/types';

export const getMessageList = (roomId: string, page: number, size = 100) =>
  api
    .get(`chat/rooms/${roomId}/messages`, {
      searchParams: { page, size },
    })
    .json<PageResponse<ChatMessage>>();
