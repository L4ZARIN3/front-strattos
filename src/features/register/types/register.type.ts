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
  pending_actions: PendingAction[];
  tokens: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
  }
}

export interface SendEmailConfirmationSuccessResponse {
  seconds_to_resend: number;
}

export interface SendEmailConfirmationTooManyRequestsResponse {
  type: 'email';
  seconds_to_resend: number;
}

export interface EmailChangeRequest {
  email: string;
}