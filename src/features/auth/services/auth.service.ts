import { apiClient } from '../../../shared/services/api';
import { LoginRequestType, LoginResponse200 } from '../types/auth.types';

export async function loginRequest(data: LoginRequestType): Promise<LoginResponse200> {
  return await apiClient.post('/auth/login', { ...data }, { authenticated: false });
}

