import { createContext, useContext } from 'react';
import type { AuthContextType } from '@/features/auth/types';

export type AuthMode = 'login' | 'register';

export const AuthContext = createContext<{
  cta: AuthContextType;
  mode: AuthMode;
} | null>(null);

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};
