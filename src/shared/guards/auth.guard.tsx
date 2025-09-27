/**
 * AuthGuard - Componente de guarda para rotas autenticadas
 * Protege rotas que exigem autenticação e verifica ações pendentes
 */
import Layout from '../components/DashboardLayout';
import { useAuthCheck } from '../hooks/useAuthCheck';
import { useEffect } from 'react';

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const { isLoading, shouldRedirect, redirectTo, isAuthenticated, isPendingRegister } = useAuthCheck();
  const location = useLocation();
  
  // Log para debug
  useEffect(() => {
    console.log('AuthGuard renderizado', { path: location.pathname });
  }, [location.pathname]);

  // Se estiver carregando, não renderiza nada
  if (isLoading) {
    return null;
  }

  // Se precisar redirecionar, faz o redirecionamento
  if (shouldRedirect && redirectTo) {
    return <Navigate to={redirectTo} replace />;
  }

  // Se não estiver autenticado, redireciona para login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver autenticado mas com registro pendente, não permite acesso
  if (isAuthenticated && isPendingRegister) {
    // Este caso já deve ter sido tratado pelo hook useAuthCheck
    // e redirecionado para a rota pendente apropriada
    return null;
  }

  // Se estiver autenticado e sem registro pendente, renderiza o layout com o conteúdo
  return <Layout>{children}</Layout>;
};

export default AuthGuard;