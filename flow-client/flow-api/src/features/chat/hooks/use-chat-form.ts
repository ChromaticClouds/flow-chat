import { z } from 'zod';
import { useSocketPublisher } from '@/socket/hooks/use-socket-publisher';
import { useForm } from '@tanstack/react-form';
import { useParams } from 'react-router-dom';

const defaultValues = {
  input: '',
};

const inputSchema = z.object({
  input: z.string().min(1),
});

export const useChatForm = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const { publish, isConnected } = useSocketPublisher();

  return useForm({
    defaultValues,
    validators: {
      onChange: inputSchema,
    },
    onSubmit: ({ value }) => {
      if (!isConnected || !roomId) return;
      const { input } = value;
      publish('chat.send', { roomId, content: input });
    },
  });
};
