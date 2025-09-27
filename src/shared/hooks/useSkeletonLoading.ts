import { useState, useCallback } from 'react';

export interface LoadingStates {
  [key: string]: boolean;
}

export interface UseSkeletonLoadingReturn {
  loadingStates: LoadingStates;
  setLoadingState: (key: string, isLoading: boolean) => void;
  setMultipleLoadingStates: (states: Partial<LoadingStates>) => void;
  isAnyLoading: boolean;
  withMinimumDuration: <T>(promise: Promise<T>, minDuration?: number) => Promise<T>;
  createSequentialLoading: (keys: string[], baseDelay?: number, increment?: number) => void;
}

/**
 * Hook personalizado para gerenciar estados de skeleton loading
 * Oferece funcionalidades avançadas como duração mínima e carregamento sequencial
 */
export const useSkeletonLoading = (initialStates: LoadingStates = {}): UseSkeletonLoadingReturn => {
  const [loadingStates, setLoadingStates] = useState<LoadingStates>(initialStates);

  // Atualizar um estado específico
  const setLoadingState = useCallback((key: string, isLoading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [key]: isLoading
    }));
  }, []);

  // Atualizar múltiplos estados
  const setMultipleLoadingStates = useCallback((states: Partial<LoadingStates>) => {
    setLoadingStates(prev => ({
      ...prev,
      ...states
    }));
  }, []);

  // Verificar se algum estado está carregando
  const isAnyLoading = Object.values(loadingStates).some(Boolean);

  // Função para garantir duração mínima de carregamento
  const withMinimumDuration = useCallback(async <T>(
    promise: Promise<T>, 
    minDuration: number = 1000
  ): Promise<T> => {
    const startTime = Date.now();
    const result = await promise;
    const elapsed = Date.now() - startTime;
    
    if (elapsed < minDuration) {
      await new Promise(resolve => setTimeout(resolve, minDuration - elapsed));
    }
    
    return result;
  }, []);

  // Criar carregamento sequencial para melhor UX
  const createSequentialLoading = useCallback((
    keys: string[], 
    baseDelay: number = 1200, 
    increment: number = 200
  ) => {
    keys.forEach((key, index) => {
      setTimeout(() => {
        setLoadingState(key, false);
      }, baseDelay + (index * increment));
    });
  }, [setLoadingState]);

  return {
    loadingStates,
    setLoadingState,
    setMultipleLoadingStates,
    isAnyLoading,
    withMinimumDuration,
    createSequentialLoading
  };
};