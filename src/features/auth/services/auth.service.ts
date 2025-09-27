import { apiClient } from '../../../shared/services/api';
import { LoginCredentialsRequest, Login200Response } from '../types/auth.types';


export async function loginRequest(
  data: LoginCredentialsRequest
): Promise<Login200Response> {
  const response = await apiClient.post(
    '/auth/login',
    { ...data }
  );
  return response as unknown as Login200Response;
}

