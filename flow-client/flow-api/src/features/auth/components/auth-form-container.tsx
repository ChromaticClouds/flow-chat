/**
 * Components
 */
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

/**
 * Hooks
 */
import { useAuthContext } from '@/features/auth/providers/auth-provider';
import { useNavigate } from 'react-router-dom';

export const AuthFormContainer = ({ children }: React.PropsWithChildren) => {
  const { cta } = useAuthContext();
  const navigate = useNavigate();

  return (
    <div className="w-sm px-4">
      <Card className="shadow-md">
        <div className="flex flex-col gap-3 p-2">
          <CardHeader>
            <div className="flex flex-col gap-3">
              <CardTitle className="text-2xl">{cta.title}</CardTitle>
              <CardDescription>{cta.description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>{children}</CardContent>
          <CardFooter className="border-none bg-background flex flex-col gap-6">
            <Button
              className="w-full h-10 rounded-full"
              type="submit"
              form={cta.submitFormId}
            >
              {cta.buttonText}
            </Button>
            <p>
              <span>{cta.footerText}</span>
              <span
                className="text-primary cursor-pointer hover:underline"
                onClick={() => navigate(cta.footerActionPath)}
              >
                {cta.footerActionLabel}
              </span>
            </p>
          </CardFooter>
        </div>
      </Card>
    </div>
  );
};
