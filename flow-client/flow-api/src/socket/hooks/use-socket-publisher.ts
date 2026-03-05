/**
 * Hooks
 */
import { useCallback } from 'react';
import { useSocketApi } from '@/socket/hooks/use-socket-api';

/**
 * Types
 */
import type {
  CommandRoute,
  CommandPayload,
} from '@/socket/types/socket-routes';

export const useSocketPublisher = () => {
  const { api, isConnected } = useSocketApi();

  const publish = useCallback(
    <R extends CommandRoute>(route: R, body: CommandPayload<R>) => {
      if (!isConnected) return false;
      return api.publish(route, body);
    },
    [api, isConnected],
  );

  return { publish, isConnected };
};
