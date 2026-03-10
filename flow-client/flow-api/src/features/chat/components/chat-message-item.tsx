import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { UserSummary } from '@/features/auth/types';
import type { ChatMessage } from '@/features/chat/types';

type ChatMessageItemProps = {
  me?: UserSummary;
  message: ChatMessage;
};

export const ChatMessageItem = ({ me, message }: ChatMessageItemProps) => {
  const isMine = me?.id === message.user.id;

  return (
    <li className={`flex items-start gap-3 ${isMine && 'flex-row-reverse'}`}>
      <Avatar>
        <AvatarImage />
        <AvatarFallback>
          {message.user.username.toUpperCase().slice(0, 1)}
        </AvatarFallback>
      </Avatar>

      <div className={`flex flex-col gap-1 ${isMine && 'items-end'}`}>
        <div className="flex items-center gap-2">
          <span>{message.user.username}</span>
          <time className="text-muted-foreground text-xs">
            {new Date(message.sentAt).toLocaleTimeString('ko-KR', {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </time>
        </div>

        <span className={
          `rounded-lg 
          ${isMine ? 'bg-primary rounded-tr-none' : 'bg-secondary rounded-tl-none'} 
          shadow-lg py-2 px-3 w-fit max-w-60 wrap-break-word`
        }>
          {message.content}
        </span>
      </div>
    </li>
  );
};
