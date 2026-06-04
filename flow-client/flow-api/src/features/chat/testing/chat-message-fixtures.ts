import type { UserSummary } from '@/features/auth/types';
import type { ChatMessage } from '@/features/chat/types';

export const me: UserSummary = {
  id: 'user-me',
  username: 'hype',
  email: 'hype@example.com',
  status: 'ACTIVE',
};

export const meChatUser = {
  id: me.id,
  username: me.username,
  status: me.status,
} satisfies ChatMessage['user'];

export const cloudUser = {
  id: 'user-other',
  username: 'cloud',
  status: 'ACTIVE',
} satisfies ChatMessage['user'];

export const riverUser = {
  id: 'user-river',
  username: 'river',
  status: 'ACTIVE',
} satisfies ChatMessage['user'];

export const baseMessage: ChatMessage = {
  id: 'message-1',
  roomId: 'room-main',
  content: 'Let us pin the chat message states in Storybook before the next PR.',
  sentAt: '2026-06-04T00:15:00.000Z',
  user: cloudUser,
};

type ChatMessageOverrides = Partial<Omit<ChatMessage, 'user'>> & {
  user?: ChatMessage['user'];
};

export const makeChatMessage = (
  overrides: ChatMessageOverrides = {},
): ChatMessage => ({
  ...baseMessage,
  ...overrides,
  user: overrides.user ?? baseMessage.user,
});

export const myMessage = makeChatMessage({
  id: 'message-2',
  content: 'My messages should stay right aligned with the primary bubble.',
  sentAt: '2026-06-04T00:16:00.000Z',
  user: meChatUser,
});

export const longMessage = makeChatMessage({
  id: 'message-3',
  content:
    'Long messages should wrap inside the bubble without stretching the chat lane or pushing the avatar out of place.',
  sentAt: '2026-06-04T00:17:00.000Z',
});

export const loadingUserMessage = makeChatMessage({
  id: 'message-4',
  content:
    'When the current user query has not resolved yet, this should still render as a safe non-owner message.',
  sentAt: '2026-06-04T00:18:00.000Z',
});

export const mixedMessages: ChatMessage[] = [
  makeChatMessage({
    id: 'message-8',
    content: 'Newest message is first in data and appears at the bottom.',
    sentAt: '2026-06-04T00:22:00.000Z',
    user: riverUser,
  }),
  makeChatMessage({
    id: 'message-7',
    content: 'The observer sentinel can sit above this reversed list.',
    sentAt: '2026-06-04T00:21:00.000Z',
    user: meChatUser,
  }),
  makeChatMessage({
    id: 'message-6',
    content: 'Owner and non-owner messages should alternate cleanly.',
    sentAt: '2026-06-04T00:20:00.000Z',
    user: cloudUser,
  }),
  makeChatMessage({
    id: 'message-5',
    content: 'Older messages remain visually higher in the scroll area.',
    sentAt: '2026-06-04T00:19:00.000Z',
    user: meChatUser,
  }),
];

export const longMessages: ChatMessage[] = [
  makeChatMessage({
    id: 'message-long-word',
    content:
      'AverylongunbrokenwordshouldwrapwithoutbreakingthechatmessagelistlayoutorcreatinghorizontaloverflowintheStorybookcanvas.',
    sentAt: '2026-06-04T00:25:00.000Z',
    user: meChatUser,
  }),
  makeChatMessage({
    id: 'message-long-copy',
    content:
      'This longer paragraph checks how the message list handles several wrapped lines, avatar alignment, timestamps, and mixed bubble widths while staying inside the fixed chat viewport.',
    sentAt: '2026-06-04T00:24:00.000Z',
    user: cloudUser,
  }),
  myMessage,
  longMessage,
];

export const longListMessages: ChatMessage[] = Array.from(
  { length: 18 },
  (_, index) => {
    const newestOffset = 18 - index;
    const user = index % 3 === 0 ? meChatUser : index % 3 === 1 ? cloudUser : riverUser;

    return makeChatMessage({
      id: `message-list-${newestOffset}`,
      content: `Scrollable message ${newestOffset} keeps spacing stable in the list viewport.`,
      sentAt: `2026-06-04T00:${String(30 + index).padStart(2, '0')}:00.000Z`,
      user,
    });
  },
);
