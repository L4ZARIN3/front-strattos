import { verifyPedingActions } from '../services/register.service';

export function usePendingActions() {

    const verifyPendingActions = async () => {
        const response = await verifyPedingActions();
        return response;
    }

    const handlePendingActions = async (): Promise<string|boolean> => {
        try {
            const response = await verifyPendingActions();

            if (response.flag === "PENDING_ACTIONS" && Array.isArray(response.data)) {
                const pendingActions = response.data;
                
                if (pendingActions.includes("EMAIL_CONFIRMATION")) {
                    return '/register/email-confirmation';
                } else if (pendingActions.includes("PHONE_CONFIRMATION")) {
                    return '/register/phone-confirmation';
                }
            }
            return false;
        } catch (error) {
            console.error("Erro ao verificar pendências:", error);
            return false;
        }

    }

    return {
        verifyPendingActions,
        handlePendingActions
    };
}
