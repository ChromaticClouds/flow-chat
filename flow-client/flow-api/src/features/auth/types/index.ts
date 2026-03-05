export type RegisterRequest = {
  email: string;
  username: string;
  password: string;
};

export type LoginRequest = Omit<RegisterRequest, 'username'>;

export type UserStatus =
  | 'PENDING'
  | 'ACTIVE'
  | 'INACTIVE'
  | 'DELETED'
  | 'BANNED';

export type UserSummary = {
  id: string;
  username: string;
  email: string;
  status: UserStatus;
};

export type AuthResponse = {
  message: string;
  accessToken: string;
  user: UserSummary;
};

export type AuthContextType = {
  submitFormId: string;
  title: string;
  description: string;
  buttonText: string;
  footerText: string;
  footerActionLabel: string;
  footerActionPath: string;
};
