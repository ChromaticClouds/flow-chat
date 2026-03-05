/**
 * Components
 */
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Button } from '@/components/ui/button';
import { CardFooter } from '@/components/ui/card';

/**
 * Hooks
 */
import { useChatForm } from '@/features/chat/hooks/use-chat-form';

/**
 * Assets
 */
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpIcon } from '@hugeicons/core-free-icons';

export const ChatInputArea = () => {
  const form = useChatForm();

  return (
    <form
      className="w-full"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <div className="flex gap-3">
        <form.Field name="input">
          {(field) => (
            <InputGroup>
              <InputGroupInput
                name={field.name}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                autoComplete="off"
              />
            </InputGroup>
          )}
        </form.Field>
        <form.Subscribe selector={(s) => [s.canSubmit, s.isTouched]}>
          {([canSubmit, isTouched]) => (
            <Button
              disabled={!canSubmit || !isTouched}
              size="icon"
              className="rounded-full"
              type="submit"
            >
              <HugeiconsIcon icon={ArrowUpIcon} />
            </Button>
          )}
        </form.Subscribe>
      </div>
    </form>
  );
};
