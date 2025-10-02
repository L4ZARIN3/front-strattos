import { ApiError } from './api';
import { ApiErrorType } from '../types/api.types';

// Interface para handlers de erro
export interface ErrorHandler<T = unknown> {
  handleError: (error: ApiError<T>) => {
    message: string;
    action?: () => void;
    data?: any;
  };
}

// Interface para o registro de handlers
export interface ErrorHandlerRegistry {
  registerHandler: <T>(
    errorType: number | string,
    handler: ErrorHandler<T>
  ) => void;
  getHandler: <T>(errorType: number | string) => ErrorHandler<T> | undefined;
  handleError: <T>(error: ApiError<T>) => {
    message: string;
    action?: () => void;
    data?: any;
  };
}

// Implementação do registro de handlers
class ErrorHandlerRegistryImpl implements ErrorHandlerRegistry {
  private handlers: Map<string | number, ErrorHandler<any>> = new Map();
  private defaultHandler: ErrorHandler<any>;

  constructor() {
    // Handler padrão para erros não mapeados
    this.defaultHandler = {
      handleError: (error: ApiError<any>) => {
        console.error('Erro não tratado:', error);
        return {
          message: error.message || 'Ocorreu um erro inesperado',
        };
      },
    };
  }

  // Registra um handler para um tipo específico de erro
  registerHandler<T>(errorType: number | string, handler: ErrorHandler<T>): void {
    this.handlers.set(errorType, handler);
  }

  // Obtém um handler para um tipo específico de erro
  getHandler<T>(errorType: number | string): ErrorHandler<T> | undefined {
    return this.handlers.get(errorType);
  }

  // Trata um erro usando o handler apropriado
  handleError<T>(error: ApiError<T>) {
    // Primeiro tenta encontrar um handler pelo código HTTP
    let handler = this.getHandler<T>(error.code || 0);

    // Se não encontrar pelo código, tenta pela flag (se existir)
    if (!handler && error.payload && typeof error.payload === 'object' && 'flag' in error.payload) {
      const flag = (error.payload as any).flag;
      if (flag) {
        handler = this.getHandler<T>(flag);
      }
    }

    // Se ainda não encontrou, usa o handler padrão
    if (!handler) {
      return this.defaultHandler.handleError(error);
    }

    return handler.handleError(error);
  }
}

// Singleton para uso global
export const errorHandlerRegistry = new ErrorHandlerRegistryImpl();

// Função utilitária para registrar handlers de forma mais concisa
export function registerErrorHandler<T>(
  errorType: number | string,
  handlerFn: (error: ApiError<T>) => {
    message: string;
    action?: () => void;
    data?: any;
  }
): void {
  errorHandlerRegistry.registerHandler(errorType, {
    handleError: handlerFn,
  });
}

// Função utilitária para tratar erros
export function handleApiError<T>(error: ApiError<T>) {
  return errorHandlerRegistry.handleError(error);
}