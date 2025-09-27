import { ApiGenericResponse422 } from "../../../shared/types/api.types";
import { PendingAction } from "./confirmation.type";

export interface RegisterUserRequest {
  type: 'individual' | 'business';
  name: string;
  email: string;
  phone_number: string;
  password: string;
  password_confirmation: string;
  zipCode: string;
  document: string;
  birthdate?: string;
  company_name?: string;
  business_area?: string;
}

export interface RegisterSuccessResponse {
  status: true;
  message: string;
  flag: string;
  pending_actions: PendingAction[];
  data: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
  };
}

export type RegisterApiResponse =
  | RegisterSuccessResponse
  | ApiGenericResponse422;