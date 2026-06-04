/**
 * Components
 */
import { CardContent } from '@/components/ui/card';
import { ChatMessageList } from '@/features/chat/components/chat-message-list';

/**
 * Hooks
 */
import { useChatAppend } from '@/features/chat/hooks/use-chat-append';
import { useChatQuery } from '@/features/chat/hooks/use-chat-query';
import { usePreserveScrollOnPrepend } from '@/features/chat/hooks/use-preserve-scroll-on-prepend';
import { useTopInfiniteLoader } from '@/features/chat/hooks/use-top-infinite-loader';
import { useSocketTopicSubscription } from '@/socket/hooks/use-socket-topic-subscription';
import { useMemo, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useOnMessage } from '@/features/chat/hooks/use-on-message';
import { useInitialScroll } from '@/features/chat/hooks/use-initial-scroll';
import { useAutoScrollOnAppend } from '@/features/chat/hooks/use-auto-scroll-on-append';

export const ChatContent = () => {
  const { roomId } = useParams<{ roomId: string }>();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useChatQuery(roomId);

  const append = useChatAppend(roomId);

  const messages = useMemo(
    () => data?.pages.flatMap((page) => page.content) ?? [],
    [data],
  );

  const isPrependingRef = useRef(false);
  const isAppendingRef = useRef(false);
  const shouldScrollToBottomRef = useRef(false);

  const { containerRef, capture } = usePreserveScrollOnPrepend({
    itemsCount: messages.length,
    isPrependingRef,
  });

  const { observerRef } = useTopInfiniteLoader({
    enabled: !!roomId,
    hasNextPage: !!hasNextPage,
    isFetchingNextPage: isFetchingNextPage,
    containerRef,
    onLoadMore: () => {
      isPrependingRef.current = true;
      capture();
      fetchNextPage();
    },
  });

  const onMessage = useOnMessage({
    containerRef,
    shouldScrollToBottomRef,
    isAppendingRef,
    append,
  });

  useSocketTopicSubscription('chat.message', {
    scope: roomId!,
    onMessage,
  });

  useAutoScrollOnAppend({
    itemsCount: messages.length,
    containerRef,
    shouldScrollRef: shouldScrollToBottomRef,
    isAppendingRef,
  });

  useInitialScroll({
    itemsCount: messages.length,
    containerRef,
  });

  return (
    <CardContent className="p-0">
      <div
        ref={containerRef}
        className="h-100 overflow-y-auto overflow-x-hidden p-4 [overflow-anchor:auto] scrollbar-hide"
      >
        <ChatMessageList messages={messages} observerRef={observerRef} />
      </div>
    </CardContent>
  );
};
