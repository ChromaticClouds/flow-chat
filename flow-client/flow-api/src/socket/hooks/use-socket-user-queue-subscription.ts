/**
 * Hooks
 */
import { useEffect } from 'react';
import { useSocketApi } from '@/socket/hooks/use-socket-api';

/**
 * Types
 */
import type { EventRoute } from '@/socket/types/socket-routes';
import type { SubscribeOptions } from '@/socket/types/socket-scope';

export const useSocketUserQueueSubscription = <R extends EventRoute>(
  route: R,
  options: SubscribeOptions<R>,
) => {
  const { api, isConnected } = useSocketApi();

  useEffect(() => {
    if (!isConnected) return;

    const destination =
      'scope' in options
        ? api.subscribeUserQueue(route, options.scope as any, options.onMessage)
        : api.subscribeUserQueue(route, undefined as any, options.onMessage);

    if (!destination) return;
    return () => destination.unsubscribe();
  }, [api, isConnected, route, options]);
};
