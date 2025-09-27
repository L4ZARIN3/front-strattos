import { User } from '../../../shared/types';

// === TOKEN TYPES ===
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

// === CREDENTIAL TYPES ===
export interface LoginCredentialsRequest {
  email: string;
  password: string;
  otp?: string;
}

export interface Login200Response {
  status: true;
  pending_actions: string[];
  data: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
  };
}

// === ERROR TYPES ===
export interface AuthError {
  message: string;
  flag?: string;
  status?: number;
  payload?: {
    data?: PendingAction[];
    redirectTo?: string;
    message?: string;
  };
}

// === PENDING ACTION TYPES ===
export interface PendingAction {
  type: 'EMAIL_CONFIRMATION' | 'PHONE_CONFIRMATION' | 'PROFILE_COMPLETION' | 'DOCUMENT_VERIFICATION';
  required: boolean;
}

export type PendingActionType = PendingAction['type'];

// === RESPONSE TYPES ===
export interface UserVerificationResponse {
  status: 'verified' | 'pending';
  pendingActions?: PendingAction[];
}

export interface ConfirmationCodeRequest {
  code: string;
}

export interface ConfirmationResponse {
  success: boolean;
  message?: string;
  cooldownSeconds?: number;
  token?: string;
  user?: User;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
  pending_actions?: string[];
  next_step?: string;
}

// === NAVIGATION TYPES ===
export interface NavigationOptions {
  replace?: boolean;
  // state?: any;
}