import type { authBootLoader } from '@/app/loaders/auth-boot-loader';

import { AppLoading } from '@/components/app-loading';
import { Suspense } from 'react';
import { Await, Navigate, Outlet, useLoaderData } from 'react-router-dom';

export const AuthGuard = () => {
  const { authenticated } = useLoaderData<typeof authBootLoader>();

  return (
    <Suspense fallback={<AppLoading />}>
      <Await resolve={authenticated}>
        {(success) => (
          success 
            ? <Outlet /> 
            : <Navigate to="/login" replace />
        )}
      </Await>
    </Suspense>
  );
};
