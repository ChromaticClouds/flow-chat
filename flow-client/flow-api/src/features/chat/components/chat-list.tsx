/**
 * Components
 */
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

/**
 * Hooks
 */
import { useChatAppend } from '@/features/chat/hooks/use-chat-append';
import { useChatQuery } from '@/features/chat/hooks/use-chat-query';
import { usePreserveScrollOnPrepend } from '@/features/chat/hooks/use-preserve-scroll-on-prepend';
import { useTopInfiniteLoader } from '@/features/chat/hooks/use-top-infinite-loader';
import { useSocketTopicSubscription } from '@/socket/hooks/use-socket-topic-subscription';
import { useCallback, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

/**
 * Types
 */
import type { EventPayload } from '@/socket/types/socket-routes';
import { ScrollArea } from '@/components/ui/scroll-area';

export const ChatList = () => {
  const { roomId } = useParams<{ roomId: string }>();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useChatQuery(roomId);

  const append = useChatAppend(roomId);

  const onMessage = useCallback(
    (payload: EventPayload<'chat.message'> | null) => {
      append(payload);
    },
    [append],
  );

  useSocketTopicSubscription('chat.message', {
    scope: roomId!,
    onMessage,
  });

  const messages = useMemo(
    () => data?.pages.flatMap((p) => p.content) ?? [],
    [data],
  );

  const { containerRef, capture } = usePreserveScrollOnPrepend(messages.length);

  const { topRef } = useTopInfiniteLoader({
    enabled: !!roomId,
    hasMore: !!hasNextPage,
    isLoading: isFetchingNextPage,
    root: containerRef.current,
    onLoadMore: () => {
      capture();
      fetchNextPage();
    },
  });

  return (
    <div
      ref={containerRef}
      className="h-100 overflow-y-auto overflow-x-hidden px-4"
    >
      <div ref={topRef} />
      <ScrollArea>
        <ul className="flex flex-col gap-6">
          {messages.map((message) => (
            <li key={message.id} className="flex items-start gap-3">
              <Avatar>
                <AvatarImage />
                <AvatarFallback>HR</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1">
                <div className="flex gap-2 items-center">
                  <span>HR</span>
                  <time className="text-muted-foreground text-xs">
                    {new Date(message.sentAt).toLocaleTimeString()}
                  </time>
                </div>
                <span className="bg-primary p-2 rounded-lg rounded-tl-none w-max">
                  {message.content}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
};
