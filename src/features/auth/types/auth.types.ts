import { PendingAction } from '../../register/types/confirmation.type';

export interface LoginRequestType {
  email: string;
  password: string;
  otp?: string;
}

export interface LoginResponse200 {
  status: true;
  message: string;
  data: {
    pending_actions: PendingAction[];
    tokens: {
      access_token: string;
      refresh_token: string;
      token_type: string;
      expires_in: number;
    };
  }
}

export interface LoginResponse401 {
  status: false;
  message: string;
  flag: 'INVALID_USER_OR_PASSWORD';
  data: [];
}