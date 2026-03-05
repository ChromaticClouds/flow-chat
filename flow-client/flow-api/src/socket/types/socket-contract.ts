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
      userId: string;
      roomId: string
      content: string;
      sentAt: string;
    };
    typing: { roomId: string; userId: string; isTyping: boolean };
  };
};
