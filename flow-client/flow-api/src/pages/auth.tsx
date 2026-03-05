import { Background } from '@/components/background';
import { AuthFormContainer } from '@/features/auth/components/auth-form-container';
import { AuthLayout } from '@/features/auth/components/auth-layout';
import { AuthForm } from '@/features/auth/components/auth-form';
import { AuthProvider } from '@/features/auth/providers/auth-provider';

export const Auth = () => {
  return (
    <Background variant="center">
      <AuthProvider>
        <AuthLayout>
          <AuthFormContainer>
            <AuthForm />
          </AuthFormContainer>
        </AuthLayout>
      </AuthProvider>
    </Background>
  );
};
