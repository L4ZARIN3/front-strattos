// src/router/guards/guards.ts
import { notFound, redirect } from '@tanstack/react-router';
import { useAuthStore } from '../../../features/auth/store/auth.store';
import { useRegisterStore } from '../../../features/register/store/register.store';

export async function registerGuard() {
  const { isAuthenticated } = useAuthStore.getState();
  const { isPendingRegister, emailIsPending, phoneIsPending } = useRegisterStore.getState();

  if (!isAuthenticated && !isPendingRegister) {
    throw notFound();
  }

  if (isAuthenticated && !isPendingRegister && !emailIsPending && !phoneIsPending) {
    throw redirect({ to: '/dashboard' });
  }

  return true;
}
