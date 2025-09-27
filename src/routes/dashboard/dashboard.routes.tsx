import {
  createRoute,
  redirect,
} from '@tanstack/react-router';
import { rootRoute } from '../../router';
import { useAuthStore } from '../../features/auth/store/auth.store';
import { useRegisterStore } from '../../features/register/store/register.store';
import HomeDashboardPage from '../../pages/HomeDashboardPage';
import DashboardLayout from '../../shared/components/DashboardLayout';


export const dashboardRootRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'dashboard',
  component: DashboardLayout,
  beforeLoad: async () => {
    const { isAuthenticated } = useAuthStore.getState();
    const { isPendingRegister } = useRegisterStore.getState();

    if (!isAuthenticated) {
      throw redirect({ to: '/login' });
    }

    if (isAuthenticated && !isPendingRegister) {
      return;
    }

    console.log('nao era pra chegar');
    return;
  },
});


export const homeDashboardRoute = createRoute({
    getParentRoute: () => dashboardRootRoute,
    path: '/dashboard',
    component: HomeDashboardPage,
});


export const dashboardRoutes = dashboardRootRoute.addChildren([
    homeDashboardRoute,
]);