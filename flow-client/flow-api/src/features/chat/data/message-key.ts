export const messagesKey = (roomId: string) =>
  ['chat', 'messages', roomId] as const;
