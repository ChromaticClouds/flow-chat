import { z } from 'zod';

export const passwordBase = z
  .string()
  .min(8, '비밀번호는 최소 8자 이상이어야 합니다.')
  .max(32, '비빌번호는 최대 32자 이하여야 합니다.')
  .regex(/[0-9]/, '숫자를 1개 이상 포함해야 합니다.')
  .regex(/[^A-Za-z0-9]/, '특수문자를 1개 이상 포함해야 합니다.');

export const registerSchema = z.object({
  email: z.email('올바른 이메일 형식이 아닙니다.'),
  username: z
    .string()
    .min(2, '사용자명은 최소 2글자 이상이어야 합니다.')
    .max(16, '사용자명은 최대 16글자 이하여야 합니다.'),
  password: passwordBase,
});

export const loginSchema = z.object({
  email: z.string().min(1, '이메일을 입력해주세요.'),
  password: z.string().min(1, '비밀번호를 입력해주세요.'),
});
