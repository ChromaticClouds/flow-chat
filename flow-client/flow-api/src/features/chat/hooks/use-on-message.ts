import type { useChatAppend } from '@/features/chat/hooks/use-chat-append';
import type { EventPayload } from '@/socket/types/socket-routes';
import { useCallback } from 'react';

type UseOnMessageParams = {
  containerRef: React.RefObject<HTMLDivElement | null>;
  shouldScrollToBottomRef: React.RefObject<boolean>;
  isAppendingRef: React.RefObject<boolean>;
  append: ReturnType<typeof useChatAppend>;
};

const isNearBottom = (element: HTMLDivElement, threshold = 80) => {
  const distanceFromBottom =
    element.scrollHeight - element.scrollTop - element.clientHeight;

  return distanceFromBottom <= threshold;
};

export const useOnMessage = ({
  containerRef,
  shouldScrollToBottomRef,
  isAppendingRef,
  append,
}: UseOnMessageParams) => {
  return useCallback(
    (payload: EventPayload<'chat.message'> | null) => {
      if (!payload) return;

      const element = containerRef.current;
      if (element) shouldScrollToBottomRef.current = isNearBottom(element);
      else shouldScrollToBottomRef.current = false;

      isAppendingRef.current = true;
      append(payload);
    },
    [append, containerRef, isAppendingRef, shouldScrollToBottomRef],
  );
};
