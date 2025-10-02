// register.routes.tsx
import {
  createRoute,
} from '@tanstack/react-router';

import { publicRoute } from '../../../routes/public.routes';
import { registerGuard } from '../guards/register.guard';
import { emailConfirmationGuard } from '../guards/email.confirmation.guard';
import { phoneConfirmationGuard } from '../guards/phone.confirmation.guard';
import ChangeEmailPage from '../pages/email-change.page';
import EmailConfirmationPage from '../pages/email-confirmation.page';
import RegisterPage from '../pages/register.page';
import PhoneConfirmationPage from '../pages/phone-confirmation.page';
import ChangePhonePage from '../pages/phone-change.page';


// --------------------
// Rota processo base
// --------------------

// eslint-disable-next-line react-refresh/only-export-components
export const registerProcessRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/register',
  component: RegisterPage,
});


// eslint-disable-next-line react-refresh/only-export-components
export const registerContext = createRoute({
  getParentRoute: () => registerProcessRoute,
  id: 'register-process',
  beforeLoad: registerGuard,
});

// --------------------
// Email Confirmation
// --------------------
export const RegisterEmailConfirmationRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/email-confirmation',
  beforeLoad: emailConfirmationGuard,
  component: EmailConfirmationPage,
});

// --------------------
// Email Change
// --------------------
export const RegisterEmailChangeRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/email-change',
  beforeLoad: emailConfirmationGuard,
  component: ChangeEmailPage,
});

// --------------------
// Phone Confirmation
// --------------------
export const RegisterPhoneConfirmationRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/phone-confirmation',
  beforeLoad: phoneConfirmationGuard,
  component: PhoneConfirmationPage,
});

// --------------------
// Phone Change
// --------------------
export const RegisterPhoneChangeRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/phone-change',
  beforeLoad: phoneConfirmationGuard,
  component: ChangePhonePage,
});

// --------------------
// Agrupando tudo
// --------------------
// eslint-disable-next-line react-refresh/only-export-components
export const registerRoutes = registerProcessRoute.addChildren([
  RegisterEmailConfirmationRoute,
  RegisterEmailChangeRoute,
  RegisterPhoneConfirmationRoute,
  RegisterPhoneChangeRoute,
]);
