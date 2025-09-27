import React, { useEffect } from 'react';
import { interceptApiError } from '../../../shared/services';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export function ErrorBoundary({ children }: ErrorBoundaryProps) {
  // Ativa o interceptor global de erros
  useEffect(() => {
    // Configuração do interceptor global de erros
    const handleGlobalError = (error: any) => {
      interceptApiError(error);
    };

    // Adiciona o listener global de erros não tratados
    window.addEventListener('unhandledrejection', (event) => handleGlobalError(event.reason));
    
    // Cleanup ao desmontar o componente
    return () => {
      window.removeEventListener('unhandledrejection', (event) => handleGlobalError(event.reason));
    };
  }, []);

  return <>{children}</>;
}

export default ErrorBoundary;