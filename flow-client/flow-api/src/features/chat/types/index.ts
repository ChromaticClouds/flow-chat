import type { UserStatus } from "@/features/auth/types";
import type { EventPayload } from "@/socket/types/socket-routes";

export type ChatUserSummary = {
  id: string;
  username: string;
  status: UserStatus
}

export type ChatMessage = EventPayload<'chat.message'>;