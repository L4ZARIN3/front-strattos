// router.tsx
import { createRootRoute, createRouter, Outlet } from '@tanstack/react-router';

import { registerRoutes } from './features/register/routes/register.routes';
import { dashboardRoutes } from './routes/dashboard/dashboard.routes';
import NotFoundPage from './shared/components/NotFoundPage';
import { publicRoutes } from './routes/public.routes';

// --------------------
// ROOT ROUTE
// --------------------
export const rootRoute = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: NotFoundPage, // Será usado se uma rota filha não for encontrada
});

// --------------------
// ÁRVORE DE ROTAS
// --------------------
const routeTree = rootRoute.addChildren([
  publicRoutes,
  registerRoutes,
  dashboardRoutes,
]);

// --------------------
// ROUTER
// --------------------
export const router = createRouter({
  routeTree,
  defaultNotFoundComponent: NotFoundPage, // fallback global para qualquer rota não encontrada
});

// --------------------
// TIPAGEM GLOBAL DO ROUTER
// --------------------
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
