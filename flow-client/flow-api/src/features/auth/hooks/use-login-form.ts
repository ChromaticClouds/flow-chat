import { useLoginMutation } from '@/features/auth/hooks/use-login-mutation';
import { loginSchema } from '@/features/auth/schema/auth-schema';
import { useAppForm } from '@/lib/form/form-context';

const defaultValues = { email: '', password: '' };

export const useLoginForm = () => {
  const loginMutation = useLoginMutation();

  return useAppForm({
    defaultValues,
    validators: { onSubmit: loginSchema },
    onSubmit: ({ value }) => loginMutation.mutateAsync(value),
  });
}
