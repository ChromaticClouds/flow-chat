import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatMessageItem } from '@/features/chat/components/chat-message-item';
import type { UserSummary } from '@/features/auth/types';
import type { ChatMessage } from '@/features/chat/types';

const me: UserSummary = {
  id: 'user-me',
  username: 'hype',
  email: 'hype@example.com',
  status: 'ACTIVE',
};

const otherUser = {
  id: 'user-other',
  username: 'cloud',
  status: 'ACTIVE',
} satisfies ChatMessage['user'];

const baseMessage: ChatMessage = {
  id: 'message-1',
  roomId: 'room-main',
  content: '오늘 하네스 PR까지 통과시키고 메시지 상태도 Storybook에 고정해봅시다.',
  sentAt: '2026-06-04T00:15:00.000Z',
  user: otherUser,
};

const meta = {
  title: 'Features/Chat/ChatMessageItem',
  component: ChatMessageItem,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] rounded-lg border bg-background p-6">
        <ul className="flex flex-col gap-6">
          <Story />
        </ul>
      </div>
    ),
  ],
  args: {
    me,
    message: baseMessage,
  },
} satisfies Meta<typeof ChatMessageItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OtherMessage: Story = {};

export const MyMessage: Story = {
  args: {
    message: {
      ...baseMessage,
      id: 'message-2',
      content: '좋습니다. 내 메시지는 오른쪽 정렬과 primary bubble을 유지해야 합니다.',
      user: {
        id: me.id,
        username: me.username,
        status: me.status,
      },
    },
  },
};

export const LongMessage: Story = {
  args: {
    message: {
      ...baseMessage,
      id: 'message-3',
      content:
        '긴 메시지는 말풍선 최대 너비 안에서 줄바꿈되어야 합니다. URL처럼긴단어가붙어있는내용도레이아웃을깨뜨리지않고 자연스럽게 다음 줄로 이어져야 합니다.',
    },
  },
};

export const WithoutCurrentUser: Story = {
  args: {
    me: undefined,
    message: {
      ...baseMessage,
      id: 'message-4',
      content: '현재 사용자 정보가 아직 로딩 중이어도 상대 메시지 레이아웃으로 안전하게 보여야 합니다.',
    },
  },
};
