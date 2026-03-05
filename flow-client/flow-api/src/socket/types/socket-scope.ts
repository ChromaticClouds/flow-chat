import type { EventPayload, EventRoute } from '@/socket/types/socket-routes';
import type { IMessage } from '@stomp/stompjs';

export const eventScopeOverrides = {
  'chat.message': true,
} as const satisfies Partial<Record<EventRoute, true>>;

export type EventScopedRoute = keyof typeof eventScopeOverrides;

export type EventScopeOf<R extends EventRoute> = R extends EventScopedRoute
  ? string
  : undefined;

export type SubscribeOptions<R extends EventRoute> =
  EventScopeOf<R> extends undefined
    ? {
        onMessage: (payload: EventPayload<R> | null, raw: IMessage) => void;
      }
    : {
        scope: string;
        onMessage: (payload: EventPayload<R> | null, raw: IMessage) => void;
      };
