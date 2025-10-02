// src/router/guards/guards.ts
import { notFound, redirect } from '@tanstack/react-router';
import { useRegisterStore } from '../../../features/register/store/register.store';
// import NotFoundPage from '../../../shared/components/NotFoundPage';

export async function emailConfirmationGuard() {
    const { emailIsPending, phoneIsPending } = useRegisterStore.getState();

    if (!emailIsPending && phoneIsPending) {
        // já passou dessa etapa, manda pro telefone
        throw redirect({ to: '/register/phone-confirmation' });
    }

    if (!emailIsPending) {
        throw notFound();
    }

    return true;
}
