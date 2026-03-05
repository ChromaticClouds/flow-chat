import { Logo } from '@/assets/logo.jsx';
import { Background } from '@/components/background';
import { Spinner } from '@/components/ui/spinner';

export const AppLoading = () => {
  return (
    <Background variant="center">
      <div className="flex flex-col gap-6 items-center">
        <Logo variant="icon" size="lg" />
        <Spinner />
        <p>잠시만 기다려주세요</p>
      </div>
    </Background>
  );
};
