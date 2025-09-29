import { EmailChangeRequest, EmailChangeSuccessResponse, RegisterSuccessResponse, RegisterUserRequest, SendEmailConfirmationSuccessResponse } from '../types/register.type';
import { apiClient } from '../../../shared/services/api';
import { ApiSuccessResponse } from '../../../shared/types/api.types';
import { CodeRequest } from '../types/confirmation.type';

export async function registerRequest(data: RegisterUserRequest): Promise<ApiSuccessResponse<RegisterSuccessResponse>> {
    return await apiClient.post('/auth/register', data);
}

export async function sendEmailConfirmation(): Promise<ApiSuccessResponse<SendEmailConfirmationSuccessResponse>> {
    return await apiClient.get('/auth/register/email-setup-auth/send-email-confirmation');
}

export async function verifyEmailConfirmation(data: CodeRequest): Promise<ApiSuccessResponse> {
    return await apiClient.post('/auth/register/email-setup-auth/verify-email-confirmation', { data });
}

export async function changeEmailConfirmation(data: EmailChangeRequest): Promise<ApiSuccessResponse<unknown>> {
    return await apiClient.post('/auth/register/email-setup-auth/change-email', { data });
}

export async function sendPhoneConfirmation(): Promise<ApiResponse> {
    return await apiClient.get('/auth/register/phone-setup-auth/send-phone-confirmation');
}

export async function verifyPhoneConfirmation(code: string): Promise<ApiResponse> {
    return await apiClient.post('/auth/register/phone-setup-auth/verify-phone-confirmation', { code });
}

export async function changePhoneConfirmation(phone_number: string): Promise<ApiResponse> {
    return await apiClient.post('/auth/register/phone-setup-auth/change-phone', { phone_number });
}

export async function verifyPedingActions(): Promise<ApiResponse> {
    return await apiClient.get('/auth/register/verify-pending-actions');
}