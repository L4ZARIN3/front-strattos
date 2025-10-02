// src/router/guards/guards.ts
import { notFound, redirect } from '@tanstack/react-router';
import { useRegisterStore } from '../../../features/register/store/register.store';
// import NotFoundPage from '../../../shared/components/NotFoundPage';

export async function phoneConfirmationGuard() {
    const { phoneIsPending, emailIsPending } = useRegisterStore.getState();

    if (emailIsPending) {
        throw redirect({ to: '/register/email-confirmation' });
    }

    if (!phoneIsPending) {
        throw notFound();
    }

    return true;
}
