//public.routes.tsx

import { createRoute } from '@tanstack/react-router';
import LoginPage from '../pages/LoginPage';
import { rootRoute } from '../router'; // Importa a rota raiz
import { recoveryProcessRoutes } from '../features/recovery/routes/recovery.account.routes';

export const publicRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'public',
});

export const loginRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/login',
  component: LoginPage,
});

export const publicRoutes = publicRoute.addChildren([
  loginRoute,
  recoveryProcessRoutes,
]);
