import { RegisterResponse200, RegisterUserRequestType } from '../types/register.type';
import { apiClient } from '../../../shared/services/api';
import { ApiSuccessResponse } from '../../../shared/types/api.types';
import { CodeRequest, ConfirmCodeConfirmationResponse200 } from '../types/confirmation.type';
import { EmailChangeRequestType, SendConfirmationCodeToEmailResponse200 } from '../types/email.confirmation.type';
import { PhoneChangeRequestType, SendPhoneConfirmationResponse200 } from '../types/phone.confirmation.type';

export async function registerRequest(data: RegisterUserRequestType): Promise<RegisterResponse200> {
    return await apiClient.post('/auth/register', { ...data }, { authenticated: false });
}

export async function sendConfirmationCodeToEmailRequest(): Promise<SendConfirmationCodeToEmailResponse200> {
    return await apiClient.get('/auth/register/email-setup-auth/send-code-to-email', { authenticated: true });
}

export async function confirmEmailConfirmationCodeRequest(data: CodeRequest): Promise<ConfirmCodeConfirmationResponse200> {
    return await apiClient.post('/auth/register/email-setup-auth/confirm-email-code', { ...data }, { authenticated: true });
}

export async function changeEmailConfirmationRequest(data: EmailChangeRequestType): Promise<ApiSuccessResponse<unknown>> {
    return await apiClient.post('/auth/register/email-setup-auth/change-email', { ...data }, { authenticated: true });
}

export async function sendConfirmationCodeToPhoneRequest(): Promise<SendPhoneConfirmationResponse200> {
    return await apiClient.get('/auth/register/phone-setup-auth/send-code-to-phone', { authenticated: true });
}

export async function confirmPhoneConfirmationCodeRequest(data: CodeRequest): Promise<ConfirmCodeConfirmationResponse200> {
    return await apiClient.post('/auth/register/phone-setup-auth/confirm-phone-code', { ...data }, { authenticated: true });
}

export async function changePhoneConfirmationRequest(data: PhoneChangeRequestType): Promise<ApiSuccessResponse<unknown>> {
    return await apiClient.post('/auth/register/phone-setup-auth/change-phone', { ...data }, { authenticated: true });
}

export async function verifyPendingActionsRequest(): Promise<ApiSuccessResponse<unknown>> {
    return await apiClient.get('/auth/register/verify-pending-actions', { authenticated: true });
}