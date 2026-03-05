import { Logo } from '@/assets/logo';

export const AuthLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div className="flex flex-col gap-6 items-center">
      <Logo />
      {children}
    </div>
  );
};
