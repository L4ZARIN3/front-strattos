import { createRoute } from '@tanstack/react-router';
import { publicRoute } from '../../../routes/public.routes';
import PasswordResetConfirmPage from '../pages/password-reset-confirm.page';
import EmailPasswordResetPage from '../pages/recovery-password-by-email.page';
import PhonePasswordResetPage from '../pages/recovery-password-by-phone.page';
import { recoveryAccountConfirmGuard } from '../guards/recovery-account-confirm.guard';
import RecoveryPasswordLayout from '../layouts/default.layout';
import PasswordResetHomePage from '../pages/password-reset-home.page';

export const recoveryProcessRoot = createRoute({
  getParentRoute: () => publicRoute,
  id: 'recovery-process',
});

export const recoveryProcessLayoutRoute = createRoute({
  getParentRoute: () => recoveryProcessRoot,
  id: 'recovery-process-layout',
  component: RecoveryPasswordLayout,
})

export const recoveryOptionsRoute = createRoute({
  getParentRoute: () => recoveryProcessLayoutRoute,
  path: '/password-reset',
  component: PasswordResetHomePage,
});

export const recoveryAccountByEmailRoute = createRoute({
  getParentRoute: () => recoveryProcessLayoutRoute,
  path: '/password-reset/email',
  component: EmailPasswordResetPage,
});

export const recoveryAccountByPhoneRoute = createRoute({
  getParentRoute: () => recoveryProcessLayoutRoute,
  path: '/password-reset/phone',
  component: PhonePasswordResetPage,
});

export const recoveryAccountConfirmPageRoute = createRoute({
  getParentRoute: () => recoveryProcessRoot,
  path: '/password-reset/confirm/$session/$code',
  beforeLoad: recoveryAccountConfirmGuard,
  component: PasswordResetConfirmPage,
});

export const recoveryProcessRoutes = recoveryProcessRoot.addChildren([
  recoveryProcessLayoutRoute,
  recoveryOptionsRoute,
  recoveryAccountByEmailRoute,
  recoveryAccountByPhoneRoute,
  recoveryAccountConfirmPageRoute,
]);
