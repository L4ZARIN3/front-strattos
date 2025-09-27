// router.tsx
import { createRootRoute, createRouter, Outlet } from '@tanstack/react-router';

import { publicRoutes } from './routes/public.routes';
import { registerRoutes } from './routes/register.routes';
import { recoveryProcessRoutes } from './routes/recovery.account.routes';
import { dashboardRoutes } from './routes/dashboard/dashboard.routes';
import NotFoundPage from './shared/components/NotFoundPage';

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
  recoveryProcessRoutes,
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
