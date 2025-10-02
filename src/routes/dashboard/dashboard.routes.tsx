import {
  createRoute,
} from '@tanstack/react-router';
import { rootRoute } from '../../router';
import HomeDashboardPage from '../../pages/HomeDashboardPage';
import DashboardLayout from '../../shared/components/DashboardLayout';
import { authGuard } from '../../features/auth/guards/auth.guard';


export const dashboardRootRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'dashboard',
  component: DashboardLayout,
  beforeLoad: authGuard,
});


export const homeDashboardRoute = createRoute({
  getParentRoute: () => dashboardRootRoute,
  path: '/dashboard',
  component: HomeDashboardPage,
});


export const dashboardRoutes = dashboardRootRoute.addChildren([
  homeDashboardRoute,
]);