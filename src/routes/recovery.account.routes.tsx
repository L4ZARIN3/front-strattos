import { rootRoute } from '../router';
import { createRoute } from '@tanstack/react-router';
import PasswordResetPage from '../pages/PasswordResetPage';
import EmailPasswordResetPage from '../pages/EmailPasswordResetPage';
import PhonePasswordResetPage from '../pages/PhonePasswordResetPage';
import PasswordResetConfirmPage from '../pages/PasswordResetConfirmPage';


export const recoveryProcessRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'recovery-process',
});

export const reacoveryOptionsRoute = createRoute({
  getParentRoute: () => recoveryProcessRoute,
  path: '/password-reset',
  component: PasswordResetPage,
});

export const recoveryAccountByEmailRoute = createRoute({
  getParentRoute: () => recoveryProcessRoute,
  path: '/password-reset/email',
  component: EmailPasswordResetPage,
});

export const recoveryAccountByPhoneRoute = createRoute({
  getParentRoute: () => recoveryProcessRoute,
  path: '/password-reset/phone',
  component: PhonePasswordResetPage,
});

export const recoveryAccountConfirmPageRoute = createRoute({
  getParentRoute: () => recoveryProcessRoute,
  path: '/password-reset/confirm/:uuid',
  component: PasswordResetConfirmPage,
});

export const recoveryProcessRoutes = recoveryProcessRoute.addChildren([
  reacoveryOptionsRoute,
  recoveryAccountByEmailRoute,
  recoveryAccountByPhoneRoute,
  recoveryAccountConfirmPageRoute,
]);