import { AUTH_FORM_CONTEXT } from '@/features/auth/constants';
import {
  AuthContext,
  type AuthMode,
} from '@/features/auth/providers/auth-context';
import type { PropsWithChildren } from 'react';
import { useLocation } from 'react-router-dom';

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const location = useLocation();

  const mode: AuthMode = location.pathname.startsWith('/login')
    ? 'login'
    : 'register';

  const cta = AUTH_FORM_CONTEXT[mode];

  return (
    <AuthContext.Provider value={{ cta, mode }}>
      {children}
    </AuthContext.Provider>
  );
};
