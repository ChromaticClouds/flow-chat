import type { ChatUserSummary } from "@/features/chat/types";

export type CommandMap = {
  chat: {
    send: { roomId: string, content: string; };
    typing: { roomId: string, isTyping: boolean };
  };
};

export type EventMap = {
  chat: {
    message: {
      id: string;
      roomId: string
      content: string;
      sentAt: string;
      user: ChatUserSummary
    };
    typing: { roomId: string; userId: string; isTyping: boolean };
  };
};
