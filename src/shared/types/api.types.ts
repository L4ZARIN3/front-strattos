// Tipos específicos para respostas de API e tratamento de erros

export interface ApiSuccessResponse<T> {
  status: true;
  message: string;
  flag: string;
  data?: T;
}

export interface ApiErrorResponse {
  status: false;
  message: string;
  flag: string;
  data?: undefined;
  errors?: undefined;
}


// Tipos genéricos para respostas HTTP
export interface HttpResponse<T = unknown> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
}

// Tipos para interceptadores de erro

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

export enum ApiErrorType {
  FAILURE = "FAILURE",   // 4xx / falha de validação / regra de negócio
  ERROR = "ERROR",       // 5xx / erro inesperado
  CONNECTION = "CONNECTION", // rede, timeout, etc
}

export interface ApiGenericResponse422<T> {
  status: false;
  flag: 'VALIDATION_ERROR';
  errors: {
    [K in keyof T]?: string[];
  };
}

export interface ApiGenericResponse500 {
  status: false;
  flag: string;
  message: string;
  data?: [];
}