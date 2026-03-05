import { AUTH_FORM_CONTEXT } from '@/features/auth/constants';
import type { AuthContextType } from '@/features/auth/types';
import { createContext, useContext, type PropsWithChildren } from 'react';
import { useLocation } from 'react-router-dom';

type AuthMode = 'login' | 'register';

const AuthContext = createContext<{
  cta: AuthContextType;
  mode: AuthMode;
} | null>(null);

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};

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
