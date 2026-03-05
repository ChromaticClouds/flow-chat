import type { EventPayload } from "@/socket/types/socket-routes";

export type ChatMessage = EventPayload<'chat.message'>;