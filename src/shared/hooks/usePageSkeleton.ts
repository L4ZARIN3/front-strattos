import { useCallback, useEffect } from 'react';
import { useSkeletonLoading } from './useSkeletonLoading';

// ============================================================================
// HOOK ESPECIALIZADO PARA PÁGINAS COMPLETAS
// ============================================================================

interface UsePageSkeletonOptions {
  /**
   * Duração mínima do loading em ms
   * @default 1200
   */
  minDuration?: number;
  
  /**
   * Delay entre carregamentos sequenciais em ms
   * @default 200
   */
  sequentialDelay?: number;
  
  /**
   * Se deve fazer carregamento sequencial
   * @default true
   */
  useSequentialLoading?: boolean;
  
  /**
   * Callback executado quando todos os loadings terminam
   */
  onLoadingComplete?: () => void;
}

interface PageSection {
  key: string;
  fetchFn: () => Promise<any>;
  priority?: number; // Para ordenação sequencial
}

/**
 * Hook especializado para gerenciar skeleton loading em páginas completas
 * 
 * @example
 * ```tsx
 * const { 
 *   loadingStates, 
 *   loadPageData, 
 *   isPageLoading 
 * } = usePageSkeleton({
 *   minDuration: 1000,
 *   useSequentialLoading: true,
 *   onLoadingComplete: () => console.log('Página carregada!')
 * });
 * 
 * useEffect(() => {
 *   loadPageData([
 *     { key: 'header', fetchFn: fetchHeader, priority: 1 },
 *     { key: 'content', fetchFn: fetchContent, priority: 2 },
 *     { key: 'sidebar', fetchFn: fetchSidebar, priority: 3 }
 *   ]);
 * }, []);
 * ```
 */
export const usePageSkeleton = (options: UsePageSkeletonOptions = {}) => {
  const {
    minDuration = 500,
    sequentialDelay = 200,
    useSequentialLoading = true,
    onLoadingComplete
  } = options;

  const {
    loadingStates,
    setLoadingState,
    setMultipleLoadingStates,
    isAnyLoading,
    withMinimumDuration,
    createSequentialLoading
  } = useSkeletonLoading({});

  /**
   * Carrega dados de múltiplas seções da página
   */
  const loadPageData = useCallback(async (sections: PageSection[]) => {
    // Inicializa todos os estados como loading
    const initialStates = sections.reduce((acc, section) => ({
      ...acc,
      [section.key]: true
    }), {});
    
    setMultipleLoadingStates(initialStates);

    try {
      // Executa todas as requisições em paralelo
      const promises = sections.map(async (section) => {
        try {
          await withMinimumDuration(section.fetchFn(), minDuration);
          
          if (!useSequentialLoading) {
            setLoadingState(section.key, false);
          }
        } catch (error) {
          console.error(`Erro ao carregar seção ${section.key}:`, error);
          setLoadingState(section.key, false);
        }
      });

      await Promise.allSettled(promises);

      // Se usar carregamento sequencial, remove os loadings gradualmente
      if (useSequentialLoading) {
        const sortedSections = sections
          .sort((a, b) => (a.priority || 0) - (b.priority || 0))
          .map(section => section.key);
        
        await createSequentialLoading(sortedSections, minDuration, sequentialDelay);
      }

      // Callback quando tudo terminar
      if (onLoadingComplete) {
        onLoadingComplete();
      }
    } catch (error) {
      console.error('Erro no carregamento da página:', error);
      
      // Remove todos os loadings em caso de erro geral
      const errorStates = sections.reduce((acc, section) => ({
        ...acc,
        [section.key]: false
      }), {});
      
      setMultipleLoadingStates(errorStates);
    }
  }, [
    setMultipleLoadingStates,
    setLoadingState,
    withMinimumDuration,
    createSequentialLoading,
    minDuration,
    sequentialDelay,
    useSequentialLoading,
    onLoadingComplete
  ]);

  /**
   * Carrega uma seção específica
   */
  const loadSection = useCallback(async (
    key: string, 
    fetchFn: () => Promise<any>,
    customMinDuration?: number
  ) => {
    setLoadingState(key, true);
    
    try {
      await withMinimumDuration(fetchFn(), customMinDuration || minDuration);
      setLoadingState(key, false);
    } catch (error) {
      console.error(`Erro ao carregar seção ${key}:`, error);
      setLoadingState(key, false);
    }
  }, [setLoadingState, withMinimumDuration, minDuration]);

  /**
   * Recarrega toda a página
   */
  const reloadPage = useCallback((sections: PageSection[]) => {
    loadPageData(sections);
  }, [loadPageData]);

  /**
   * Para todos os loadings
   */
  const stopAllLoading = useCallback(() => {
    const currentStates = Object.keys(loadingStates).reduce((acc, key) => ({
      ...acc,
      [key]: false
    }), {});
    
    setMultipleLoadingStates(currentStates);
  }, [loadingStates, setMultipleLoadingStates]);

  return {
    // Estados
    loadingStates,
    isPageLoading: isAnyLoading,
    
    // Ações
    loadPageData,
    loadSection,
    reloadPage,
    stopAllLoading,
    
    // Utilitários
    setLoadingState,
    setMultipleLoadingStates
  };
};

// ============================================================================
// HOOK PARA PÁGINAS COM PADRÕES ESPECÍFICOS
// ============================================================================

/**
 * Hook pré-configurado para páginas de dashboard
 */
export const useDashboardSkeleton = (options?: UsePageSkeletonOptions) => {
  return usePageSkeleton({
    minDuration: 1000,
    sequentialDelay: 150,
    useSequentialLoading: true,
    ...options
  });
};

/**
 * Hook pré-configurado para páginas de listagem
 */
export const useListPageSkeleton = (options?: UsePageSkeletonOptions) => {
  return usePageSkeleton({
    minDuration: 800,
    sequentialDelay: 100,
    useSequentialLoading: false,
    ...options
  });
};

/**
 * Hook pré-configurado para páginas de detalhes
 */
export const useDetailPageSkeleton = (options?: UsePageSkeletonOptions) => {
  return usePageSkeleton({
    minDuration: 1200,
    sequentialDelay: 250,
    useSequentialLoading: true,
    ...options
  });
};

/**
 * Hook pré-configurado para páginas de formulário
 */
export const useFormPageSkeleton = (options?: UsePageSkeletonOptions) => {
  return usePageSkeleton({
    minDuration: 600,
    sequentialDelay: 100,
    useSequentialLoading: false,
    ...options
  });
};

// ============================================================================
// TIPOS PARA EXPORTAÇÃO
// ============================================================================

export type { UsePageSkeletonOptions, PageSection };