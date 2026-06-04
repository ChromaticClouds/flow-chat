import type { Meta, StoryObj } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRef, type ReactNode } from 'react';
import { ChatMessageList } from '@/features/chat/components/chat-message-list';
import {
  longListMessages,
  longMessages,
  me,
  mixedMessages,
} from '@/features/chat/testing/chat-message-fixtures';

const createStoryQueryClient = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
      },
    },
  });

  queryClient.setQueryData(['me'], me);

  return queryClient;
};

const ChatListViewport = ({ children }: { children: ReactNode }) => (
  <div className="w-[420px] rounded-lg border bg-background">
    <div className="h-100 overflow-y-auto overflow-x-hidden p-4 [overflow-anchor:auto] scrollbar-hide">
      {children}
    </div>
  </div>
);

const meta = {
  title: 'Features/Chat/ChatMessageList',
  component: ChatMessageList,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    observerRef: {
      control: false,
    },
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={createStoryQueryClient()}>
        <ChatListViewport>
          <Story />
        </ChatListViewport>
      </QueryClientProvider>
    ),
  ],
  args: {
    messages: mixedMessages,
  },
} satisfies Meta<typeof ChatMessageList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    messages: [],
  },
};

export const MixedMessages: Story = {};

export const LongMessages: Story = {
  args: {
    messages: longMessages,
  },
};

export const LongList: Story = {
  args: {
    messages: longListMessages,
  },
};

export const WithObserverSentinel: Story = {
  args: {
    messages: longListMessages,
    observerRef: createRef<HTMLDivElement>(),
  },
};
