import React, { createContext, useContext, useEffect, useState, ReactNode, useMemo, useCallback } from 'react';
import { profileService } from '../shared/services/profileService';
import { User } from '../shared/types';

interface UserContextData {
  userData: User | null;
  isLoading: boolean;
  error: string | null;
  refetchUserData: () => Promise<void>;
}

const UserContext = createContext<UserContextData | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userData, setUserData] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dataFetchedRef = React.useRef(false);

  const fetchUserData = useCallback(async () => {
    if (dataFetchedRef.current) return; // Evita múltiplas chamadas
    
    try {
      setIsLoading(true);
      setError(null);
      const response = await profileService.getUserData();
      if (response.status) {
        setUserData(response.data);
        dataFetchedRef.current = true; // Marca que os dados foram buscados com sucesso
      } else {
        setError('Erro ao carregar dados do usuário');
      }
    } catch (err) {
      console.error('Erro ao obter dados do usuário:', err);
      setError('Erro ao carregar dados do usuário');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refetchUserData = useCallback(async () => {
    dataFetchedRef.current = false; // Reseta a flag para permitir nova busca
    await fetchUserData();
  }, [fetchUserData]);

  useEffect(() => {
    fetchUserData();
    
    // Cleanup function
    return () => {
      // Nada a limpar, mas mantemos para consistência
    };
  }, [fetchUserData]);

  // Memoizar o contextValue para evitar re-renders desnecessários
  const contextValue = useMemo(() => ({
    userData,
    isLoading,
    error,
    refetchUserData,
  }), [userData, isLoading, error, refetchUserData]);

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserData = (): UserContextData => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUserData must be used within a UserProvider');
  }
  return context;
};