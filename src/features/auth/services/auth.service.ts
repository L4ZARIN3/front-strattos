import { apiClient } from '../../../shared/services/api';
import { LoginCredentialsRequest, LoginSuccessResponse } from '../types/auth.types';


export async function loginRequest(data: LoginCredentialsRequest): Promise<LoginSuccessResponse> {
  return await apiClient.post('/auth/login', { ...data });
}

