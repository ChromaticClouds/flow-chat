import { createBrowserRouter } from 'react-router-dom';
import { App } from './app';
import { Home } from '../pages/home';
import { Server } from '@/pages/server';
import { Auth } from '@/pages/auth';
import { authBootLoader } from '@/app/loaders/auth-boot-loader';
import { AuthGuard } from '@/app/guards/auth-guard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <Auth />,
      },
      {
        path: 'register',
        element: <Auth />,
      },
      {
        path: 'channels',
        loader: authBootLoader,
        element: <AuthGuard />,
        children: [{ path: ':roomId', element: <Server /> }],
      },
    ],
  },
]);
