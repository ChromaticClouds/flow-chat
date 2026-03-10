/**
 * Components
 */
import { Background } from '@/components/background';
import { Card } from '@/components/ui/card';

/**
 * Types
 */
import type { PropsWithChildren } from 'react';

export const ChatContainer = ({ children }: PropsWithChildren) => {
  return (
    <Background>
      <Card className="w-sm gap-0">{children}</Card>
    </Background>
  );
};
