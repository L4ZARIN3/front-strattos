// src/router/guards/guards.ts
import { redirect } from '@tanstack/react-router';
import { useRegisterStore } from '../../register/store/register.store';
import { useAuthStore } from '../store/auth.store';

export async function authGuard() {
    const { isAuthenticated, logout } = useAuthStore.getState();
    const { isPendingRegister, emailIsPending, phoneIsPending, clearPersistedStore } = useRegisterStore.getState();

    if (isAuthenticated && !isPendingRegister && !emailIsPending && !phoneIsPending) {
        return true;
    }

    if (!isAuthenticated) {
        throw redirect({ to: '/login' });
    }

    if (isAuthenticated && isPendingRegister) {
        throw redirect({ to: '/register/email-confirmation' });
    }

    logout();
    clearPersistedStore();
    
    throw redirect({ to: '/login' });
}
