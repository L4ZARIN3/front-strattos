// Tipos específicos para respostas de API e tratamento de erros

export interface ApiError {
  message: string;
  flag?: string;
  code?: string | number;
  details?: string;
  field?: string;
}

export interface ApiErrorResponse {
  error: ApiError;
  status: number;
  timestamp?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code?: string;
}

export interface ValidationErrorResponse {
  message: string;
  errors: ValidationError[];
  status: number;
}

// Tipos para respostas de autenticação
export interface AuthErrorResponse {
  message: string;
  flag?: 'INVALID_CREDENTIALS' | 'ACCOUNT_LOCKED' | 'EMAIL_NOT_VERIFIED' | 'PHONE_NOT_VERIFIED';
  payload?: {
    data?: unknown[];
    redirectTo?: string;
  };
}

// Tipos para recuperação de senha
export interface PasswordResetResponse {
  message: string;
  success: boolean;
}

export interface HashVerificationResponse {
  valid: boolean;
  message?: string;
  flag?: 'HASH_EXPIRED' | 'HASH_NOT_FOUND';
}

// Tipos para confirmação de código
export interface CodeConfirmationResponse {
  success: boolean;
  message: string;
  token?: string;
}

// Tipos genéricos para respostas HTTP
export interface HttpResponse<T = unknown> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
}

export interface HttpErrorResponse {
  response?: {
    data: ApiErrorResponse | AuthErrorResponse | ValidationErrorResponse;
    status: number;
    statusText: string;
  };
  message: string;
  code?: string;
}

// Tipos para interceptadores de erro
export interface ErrorInterceptorConfig {
  showToast?: boolean;
  logError?: boolean;
  redirectOnUnauthorized?: boolean;
}

// Tipos para conexão
export type ConnectionErrorType = 
  | 'NETWORK_ERROR' 
  | 'TIMEOUT' 
  | 'SERVER_ERROR' 
  | 'UNKNOWN_ERROR';

export interface ConnectionError {
  type: ConnectionErrorType;
  message: string;
  originalError?: Error;
}

export interface ApiGenericResponse422 {
  status: false;
  message: string;
  flag: string;
  errors: {
    [key: string]: string[];
  };
  [key: string]: unknown;
}