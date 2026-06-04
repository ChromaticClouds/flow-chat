import type { Meta, StoryObj } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { ChatContainer } from '@/features/chat/components/chat-container';
import { ChatHeader } from '@/features/chat/components/chat-header';
import { ChatMessageList } from '@/features/chat/components/chat-message-list';
import type { ChatMessage } from '@/features/chat/types';
import {
  longListMessages,
  longMessages,
  me,
  mixedMessages,
} from '@/features/chat/testing/chat-message-fixtures';
import { ArrowUpIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

type ChatContentStoryPanelProps = {
  messages: ChatMessage[];
  showInputArea?: boolean;
  inputValue?: string;
};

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

const StoryInputArea = ({ initialValue = '' }: { initialValue?: string }) => {
  const [value, setValue] = useState(initialValue);

  return (
    <form
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="flex gap-3">
        <InputGroup>
          <InputGroupInput
            name="message"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoComplete="off"
          />
        </InputGroup>
        <Button
          disabled={value.trim().length === 0}
          size="icon"
          className="rounded-full"
          type="submit"
        >
          <HugeiconsIcon icon={ArrowUpIcon} />
        </Button>
      </div>
    </form>
  );
};

const ChatContentStoryPanel = ({
  messages,
  showInputArea = false,
  inputValue = '',
}: ChatContentStoryPanelProps) => (
  <ChatContainer>
    <ChatHeader />
    <CardContent className="p-0">
      <div className="h-100 overflow-y-auto overflow-x-hidden p-4 [overflow-anchor:auto] scrollbar-hide">
        {messages.length > 0 ? (
          <ChatMessageList messages={messages} />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
            No messages yet.
          </div>
        )}
      </div>
    </CardContent>
    {showInputArea && (
      <CardFooter>
        <StoryInputArea initialValue={inputValue} />
      </CardFooter>
    )}
  </ChatContainer>
);

const meta = {
  title: 'Features/Chat/ChatContent',
  component: ChatContentStoryPanel,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={createStoryQueryClient()}>
        <Story />
      </QueryClientProvider>
    ),
  ],
  args: {
    messages: mixedMessages,
    showInputArea: false,
    inputValue: '',
  },
} satisfies Meta<typeof ChatContentStoryPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const EmptyConversation: Story = {
  args: {
    messages: [],
  },
};

export const MixedConversation: Story = {};

export const LongMessageContent: Story = {
  args: {
    messages: longMessages,
  },
};

export const LongMessageList: Story = {
  args: {
    messages: longListMessages,
  },
};

export const WithInputArea: Story = {
  args: {
    messages: mixedMessages,
    showInputArea: true,
    inputValue: 'Draft message for the current room',
  },
};
