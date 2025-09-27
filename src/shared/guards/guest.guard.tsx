/**
 * GuestGuard - Componente de guarda para rotas de convidados
 * Protege rotas que só devem ser acessadas por usuários não autenticados
 */
import { useAuthCheck } from '../hooks/useAuthCheck';
import { useEffect } from 'react';

interface GuestGuardProps {
  children: React.ReactNode;
}

const GuestGuard = ({ children }: GuestGuardProps) => {
  const { isLoading, shouldRedirect, redirectTo, isAuthenticated, isPendingRegister } = useAuthCheck();
  const location = useLocation();
  
  // Log para debug
  useEffect(() => {
    console.log('GuestGuard renderizado', { path: location.pathname });
  }, [location.pathname]);

  // Se estiver carregando, não renderiza nada
  if (isLoading) {
    return null;
  }

  // Se precisar redirecionar, faz o redirecionamento
  if (shouldRedirect && redirectTo) {
    return <Navigate to={redirectTo} replace />;
  }

  // Se estiver autenticado e sem registro pendente, redireciona para dashboard
  if (isAuthenticated && !isPendingRegister) {
    return <Navigate to="/dashboard" replace />;
  }

  // Se não estiver autenticado ou estiver com registro pendente mas sem redirecionamento,
  // permite o acesso às rotas de convidado
  return <>{children}</>;
};

export default GuestGuard;