import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatMessageItem } from '@/features/chat/components/chat-message-item';
import {
  baseMessage,
  loadingUserMessage,
  longMessage,
  me,
  myMessage,
} from '@/features/chat/testing/chat-message-fixtures';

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
    message: myMessage,
  },
};

export const LongMessage: Story = {
  args: {
    message: longMessage,
  },
};

export const WithoutCurrentUser: Story = {
  args: {
    me: undefined,
    message: loadingUserMessage,
  },
};
