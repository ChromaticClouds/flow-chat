import type { CommandMap, EventMap } from '@/socket/types/socket-contract';

export type StringKey<T> = keyof T & string;

export type RouteUnion<M> = {
  [D in StringKey<M>]: {
    [A in StringKey<M[D]>]: `${D}.${A}`;
  }[StringKey<M[D]>];
}[StringKey<M>];

export type PayloadOf<M, R extends string> = R extends `${infer D}.${infer A}`
  ? D extends StringKey<M>
    ? A extends StringKey<M[D]>
      ? M[D][A]
      : never
    : never
  : never;

export type CommandRoute = RouteUnion<CommandMap>;
export type CommandPayload<R extends CommandRoute> = PayloadOf<CommandMap, R>;

export type EventRoute = RouteUnion<EventMap>;
export type EventPayload<R extends EventRoute> = PayloadOf<EventMap, R>;
