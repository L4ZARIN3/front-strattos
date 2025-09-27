import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuthStore } from '../../features/auth/store/auth.store';
import { verifyPedingActions } from '../../features/register/services/register.service';
import { PendingRoutes } from '../../features/register/types/confirmation.type';

// Tempo de cache em milissegundos (5 segundos)
const CACHE_TIME = 5000;

interface AuthCheckResult {
  isLoading: boolean;
  shouldRedirect: boolean;
  redirectTo: string | null;
  error: Error | null;
}

/**
 * Hook personalizado para centralizar a verificação de autenticação e ações pendentes
 * Implementa um sistema de cache para evitar requisições redundantes
 */
export function useAuthCheck() {
  const { isAuthenticated, isPendingRegister, logout } = useAuthStore();
  const [result, setResult] = useState<AuthCheckResult>({
    isLoading: true,
    shouldRedirect: false,
    redirectTo: null,
    error: null
  });

  // Referência para armazenar o resultado em cache
  const cacheRef = useRef<{
    pendingAction: string | null;
    timestamp: number;
  }>({
    pendingAction: null,
    timestamp: 0
  });

  /**
   * Verifica se o cache é válido
   */
  const isCacheValid = useCallback(() => {
    return Date.now() - cacheRef.current.timestamp < CACHE_TIME;
  }, []);

  /**
   * Verifica ações pendentes com sistema de cache
   */
  const checkPendingActions = useCallback(async () => {
    try {
      // Se o cache for válido, usa o valor em cache
      if (isCacheValid() && cacheRef.current.pendingAction !== null) {
        console.log('Usando cache para verificação de ações pendentes');
        return cacheRef.current.pendingAction;
      }

      // Caso contrário, faz a requisição
      console.log('Fazendo requisição para verificar ações pendentes');
      const response = await verifyPedingActions();
      
      if (response.status && response.flag === 'PENDING_ACTIONS' && response.data?.length > 0) {
        const pendingAction = response.data[0];
        
        // Atualiza o cache
        cacheRef.current = {
          pendingAction,
          timestamp: Date.now()
        };
        
        return pendingAction;
      }
      
      // Se não houver ações pendentes, limpa o cache
      cacheRef.current = {
        pendingAction: null,
        timestamp: Date.now()
      };
      
      return null;
    } catch (error) {
      console.error('Erro ao verificar ações pendentes:', error);
      throw error;
    }
  }, [isCacheValid]);

  /**
   * Verifica o estado de autenticação e determina redirecionamentos
   */
  const checkAuthState = useCallback(async () => {
    try {
      // Caso 1: Não autenticado com registro pendente
      if (!isAuthenticated && isPendingRegister) {
        logout();
        return {
          shouldRedirect: true,
          redirectTo: '/login',
          error: null
        };
      }

      // Caso 2: Autenticado com registro pendente
      if (isAuthenticated && isPendingRegister) {
        try {
          const pendingAction = await checkPendingActions();
          if (pendingAction) {
            const pendingRoute = PendingRoutes[pendingAction as keyof typeof PendingRoutes];
            if (pendingRoute) {
              return {
                shouldRedirect: true,
                redirectTo: pendingRoute,
                error: null
              };
            }
          }
        } catch (error) {
          return {
            shouldRedirect: true,
            redirectTo: '/login',
            error: error as Error
          };
        }
      }

      // Caso padrão: Não há redirecionamento necessário
      return {
        shouldRedirect: false,
        redirectTo: null,
        error: null
      };
    } catch (error) {
      return {
        shouldRedirect: true,
        redirectTo: '/login',
        error: error as Error
      };
    }
  }, [isAuthenticated, isPendingRegister, logout, checkPendingActions]);

  // Efeito para verificar o estado de autenticação quando o componente é montado
  useEffect(() => {
    let isMounted = true;

    const verifyAuth = async () => {
      try {
        const authState = await checkAuthState();
        
        if (isMounted) {
          setResult({
            isLoading: false,
            ...authState
          });
        }
      } catch (error) {
        if (isMounted) {
          setResult({
            isLoading: false,
            shouldRedirect: true,
            redirectTo: '/login',
            error: error as Error
          });
        }
      }
    };

    verifyAuth();

    return () => {
      isMounted = false;
    };
  }, [checkAuthState]);

  // Função para forçar uma nova verificação
  const refreshAuthCheck = useCallback(async () => {
    setResult(prev => ({ ...prev, isLoading: true }));
    
    // Limpa o cache para forçar uma nova requisição
    cacheRef.current = {
      pendingAction: null,
      timestamp: 0
    };
    
    const authState = await checkAuthState();
    
    setResult({
      isLoading: false,
      ...authState
    });
  }, [checkAuthState]);

  return {
    ...result,
    refreshAuthCheck,
    isAuthenticated,
    isPendingRegister
  };
}