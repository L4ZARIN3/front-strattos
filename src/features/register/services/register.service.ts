import { RegisterSuccessResponse, RegisterUserRequest } from '../types/register.type';
import { apiClient, ApiResponse } from '../../../shared/services/api';

export async function registerRequest(data: RegisterUserRequest): Promise<ApiResponse<RegisterSuccessResponse>> {
    return await apiClient.post<RegisterSuccessResponse>(
        '/auth/register',
        data
    );
}

export async function sendEmailConfirmation(): Promise<ApiResponse> {
    return await apiClient.get('/auth/register/email-setup-auth/send-email-confirmation');
}

export async function verifyEmailConfirmation(code: string): Promise<ApiResponse> {
    return await apiClient.post('/auth/register/email-setup-auth/verify-email-confirmation', { code });
}

export async function changeEmailConfirmation(email: string): Promise<ApiResponse> {
    return await apiClient.post('/auth/register/email-setup-auth/change-email', { email });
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