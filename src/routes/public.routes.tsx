//public.routes.tsx

import { createRoute } from '@tanstack/react-router';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import { rootRoute } from '../router'; // Importa a rota raiz

export const publicRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'public',
});

export const loginRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/login',
  component: LoginPage,
});

export const registerRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/register',
  component: RegisterPage,
});

export const publicRoutes = publicRoute.addChildren([
  loginRoute,
  registerRoute,
]);
