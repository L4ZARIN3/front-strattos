// register.routes.tsx
import {
  createRoute,
  redirect,
} from '@tanstack/react-router';
import EmailConfirmationPage from '../pages/EmailConfirmationPage';
import ChangeEmailPage from '../pages/ChangeEmailPage';
import PhoneConfirmationPage from '../pages/PhoneConfirmationPage';
import ChangePhonePage from '../pages/ChangePhonePage';
import { rootRoute } from '../router';
import { useAuthStore } from '../features/auth/store/auth.store';
import { useRegisterStore } from '../features/register/store/register.store';
import NotFoundPage from '../shared/components/NotFoundPage';

// --------------------
// Rota processo base
// --------------------
// eslint-disable-next-line react-refresh/only-export-components
export const registerProcessRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'register-process',
  beforeLoad: async ({ location }) => {
    const { isAuthenticated } = useAuthStore.getState();
    const { isPendingRegister, emailIsPending, phoneIsPending } =
      useRegisterStore.getState();


    console.log(isAuthenticated, isPendingRegister, emailIsPending, phoneIsPending);

    // Se não está logado e nem em processo de registro → 404
    if (!isAuthenticated && !isPendingRegister) {
      throw <NotFoundPage />;
    }

    // Se email pendente → garante que comece lá
    if (
      emailIsPending &&
      !location.pathname.startsWith('/register/email')
    ) {
      throw redirect({ to: '/register/email-confirmation' });
    }

    // Se email já foi confirmado mas o telefone está pendente → vai pro telefone
    if (
      !emailIsPending &&
      phoneIsPending &&
      !location.pathname.startsWith('/register/phone')
    ) {
      throw redirect({ to: '/register/phone-confirmation' });
    }

    throw redirect({ to: '/dashboard' });

  },
});

// --------------------
// Email Confirmation
// --------------------
export const RegisterEmailConfirmationRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/register/email-confirmation',
  beforeLoad: async () => {
    const { emailIsPending, phoneIsPending } = useRegisterStore.getState();

    if (!emailIsPending && phoneIsPending) {
      // já passou dessa etapa, manda pro telefone
      throw redirect({ to: '/register/phone-confirmation' });
    }

    if (!emailIsPending) {
      throw <NotFoundPage />;
    }

    return;
  },
  component: EmailConfirmationPage,
});

// --------------------
// Email Change
// --------------------
export const RegisterEmailChangeRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/register/email-change',
  beforeLoad: async () => {
    const { emailIsPending, phoneIsPending } = useRegisterStore.getState();

    if (!emailIsPending && phoneIsPending) {
      throw redirect({ to: '/register/phone-confirmation' });
    }

    if (!emailIsPending) {
      throw <NotFoundPage />;
    }

    return;
  },
  component: ChangeEmailPage,
});

// --------------------
// Phone Confirmation
// --------------------
export const RegisterPhoneConfirmationRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/register/phone-confirmation',
  beforeLoad: async () => {
    const { phoneIsPending, emailIsPending } = useRegisterStore.getState();

    if (emailIsPending) {
      // ainda não confirmou email
      throw redirect({ to: '/register/email-confirmation' });
    }

    if (!phoneIsPending) {
      throw <NotFoundPage />;
    }

    return;
  },
  component: PhoneConfirmationPage,
});

// --------------------
// Phone Change
// --------------------
export const RegisterPhoneChangeRoute = createRoute({
  getParentRoute: () => registerProcessRoute,
  path: '/register/phone-change',
  beforeLoad: async () => {
    const { phoneIsPending, emailIsPending } = useRegisterStore.getState();

    if (emailIsPending) {
      throw redirect({ to: '/register/email-confirmation' });
    }

    if (!phoneIsPending) {
      throw <NotFoundPage />;
    }

    return;
  },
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
