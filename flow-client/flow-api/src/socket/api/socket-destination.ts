import type { EventScopeOf } from '@/socket/types/socket-scope';
import type { CommandRoute, EventRoute } from '@/socket/types/socket-routes';

export const dest = {
  cmd: <R extends CommandRoute>(route: R) => `/app/${route}`,
  topic: <R extends EventRoute>(route: R, scope?: EventScopeOf<R>) =>
    scope
      ? (`/topic/${route}.${scope}` as const)
      : (`/topic/${route}` as const),
  userQueue: <R extends EventRoute>(route: R, scope?: EventScopeOf<R>) =>
    scope
      ? (`/user/queue/${route}.${scope}` as const)
      : (`/user/queue/${route}` as const),
};
