import { Background } from '@/components/background';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChatInputArea } from '@/features/chat/components/chat-input-area';
import { ChatList } from '@/features/chat/components/chat-list';

export const ChatContainer = () => {
  return (
    <Background>
      <Card className="w-sm">
        <CardHeader className='border-b'>
          <CardTitle>공개채팅방</CardTitle>
          <CardDescription>우리들만의 소통 공간</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ChatList />
        </CardContent>
        <CardFooter>
          <ChatInputArea />
        </CardFooter>
      </Card>
    </Background>
  );
};
