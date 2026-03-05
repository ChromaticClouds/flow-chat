/**
 * Utils
 */
import { dest } from '@/socket/api/socket-destination';
import { parseJson } from '@/utils/parse-json';

/**
 * Types
 */
import type { Client, IMessage, StompSubscription } from '@stomp/stompjs';
import type {
  CommandRoute,
  CommandPayload,
  EventRoute,
  EventPayload,
} from '@/socket/types/socket-routes';
import type { EventScopeOf } from '@/socket/types/socket-scope';

export const createSocketApi = (client: Client) => {
  return {
    publish: <R extends CommandRoute>(route: R, body: CommandPayload<R>) => {
      if (!client.connected) return false;
      client.publish({
        destination: dest.cmd(route),
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      return true;
    },

    subscribeTopic: <R extends EventRoute>(
      route: R,
      scope: EventScopeOf<R>,
      onMessage: (payload: EventPayload<R> | null, raw: IMessage) => void,
    ): StompSubscription | null => {
      if (!client.connected) return null;

      return client.subscribe(
        scope ? dest.topic(route, scope) : dest.topic(route),
        (msg) => onMessage(parseJson(msg.body), msg),
      );
    },

    subscribeUserQueue: <R extends EventRoute>(
      route: R,
      scope: EventScopeOf<R>,
      onMessage: (payload: EventPayload<R> | null, raw: IMessage) => void,
    ): StompSubscription | null => {
      if (!client.connected) return null;

      return client.subscribe(
        scope ? dest.userQueue(route, scope) : dest.userQueue(route),
        (msg) => onMessage(parseJson(msg.body), msg),
      );
    },
  };
};
