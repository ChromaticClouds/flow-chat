import { FieldGroup } from '@/components/ui/field';

import { useLoginForm } from '@/features/auth/hooks/use-login-form';
import { useRegisterForm } from '@/features/auth/hooks/use-register-form';
import { useAuthContext } from '@/features/auth/providers/auth-provider';

const LoginForm = () => {
  const { cta } = useAuthContext();
  const form = useLoginForm();

  return (
    <form
      id={cta.submitFormId}
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.AppField
          name="email"
          children={(field) => <field.FormField label="이메일" type="email" />}
        />
        <form.AppField
          name="password"
          children={(field) => (
            <field.FormField label="비밀번호" type="password" />
          )}
        />
      </FieldGroup>
    </form>
  );
};

const RegisterForm = () => {
  const { cta } = useAuthContext();
  const form = useRegisterForm();

  return (
    <form
      id={cta.submitFormId}
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.AppField
          name="email"
          children={(field) => <field.FormField label="이메일" type="email" />}
        />
        <form.AppField
          name="username"
          children={(field) => <field.FormField label="사용자명" />}
        />
        <form.AppField
          name="password"
          children={(field) => (
            <field.FormField label="비밀번호" type="password" />
          )}
        />
      </FieldGroup>
    </form>
  );
};

export const AuthForm = () => {
  const { mode } = useAuthContext();

  return mode === 'register' ? <RegisterForm /> : <LoginForm />;
};
