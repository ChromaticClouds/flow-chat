import { useRegisterMutation } from '@/features/auth/hooks/use-register-mutation';
import { registerSchema } from '@/features/auth/schema/auth-schema';
import { useAppForm } from '@/lib/form/form-context';

const defaultValues = { email: '', username: '', password: '' };

export const useRegisterForm = () => {
  const registerMutation = useRegisterMutation();

  return useAppForm({
    defaultValues,
    validators: { onChange: registerSchema },
    onSubmit: ({ value }) => registerMutation.mutateAsync(value),
  });
};
