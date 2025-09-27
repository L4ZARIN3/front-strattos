import { useState, useCallback } from 'react';
import { interceptApiError, ApiError } from '../services';

export interface UseFormHandlerOptions {
  onSuccess?: () => void;
  onError?: (error: string) => void;
  showSuccessOnBusinessError?: boolean;
}

export interface UseFormHandlerReturn {
  isLoading: boolean;
  error: string | null;
  success: string | null;
  handleSubmit: <T = unknown>(
    submitFn: (data?: T) => Promise<void>,
    data?: T,
    successMessage?: string
  ) => Promise<void>;
  clearError: () => void;
  clearSuccess: () => void;
  setError: (error: string | null) => void;
  setSuccess: (success: string | null) => void;
}

/**
 * Hook personalizado para gerenciar estado de formulários com tratamento de erros
 * e loading otimizado para performance
 */
export const useFormHandler = (options: UseFormHandlerOptions = {}): UseFormHandlerReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = useCallback(async <T = unknown>(
    submitFn: (data?: T) => Promise<void>,
    data?: T,
    successMessage?: string
  ) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await submitFn(data);
      
      if (successMessage) {
        setSuccess(successMessage);
      }
      
      options.onSuccess?.();
    } catch (err: unknown) {
      // Sempre intercepta para tratar erros de conexão (toast, etc.)
      interceptApiError(err);

      // SEMPRE repassa erros 422 para o componente de formulário tratar
      if (err instanceof ApiError && err.status === 422) {
        throw err;
      }
      
      if (err instanceof ApiError && err.connectionErrorType) {
        const errorMessage = err.message;
        setError(errorMessage);
        options.onError?.(errorMessage);
      } else {
        // Erro de negócio
        if (options.showSuccessOnBusinessError && successMessage) {
          setSuccess(successMessage);
        } else {
          const errorMessage = (err as Error).message || 'Ocorreu um erro inesperado';
          setError(errorMessage);
          options.onError?.(errorMessage);
        }
      }
    } finally {
      setIsLoading(false);
    }
  }, [options]);

  const clearError = useCallback(() => setError(null), []);
  const clearSuccess = useCallback(() => setSuccess(null), []);

  return {
    isLoading,
    error,
    success,
    handleSubmit,
    clearError,
    clearSuccess,
    setError,
    setSuccess,
  };
};

export default useFormHandler;