import type { AuthContextType } from '@/features/auth/types';

export const AUTH_FORM_CONTEXT = {
  register: {
    submitFormId: 'register',
    title: '계정 만들기',
    description: '가입에 필요한 정보를 입력해주세요',
    buttonText: '회원가입',
    footerText: '로그인할 계정이 이미 있으신가요? ',
    footerActionLabel: '로그인',
    footerActionPath: '/login',
  },
  login: {
    submitFormId: 'login',
    title: '돌아오신 것을 환영합니다',
    description: '다시 만나서 반가워요',
    buttonText: '로그인',
    footerText: '계정이 없으신가요? ',
    footerActionLabel: '가입하기',
    footerActionPath: '/register',
  },
} satisfies Record<'login' | 'register', AuthContextType>;
