/**
 * RegisterGuard - Componente de guarda para rotas de registro
 * Protege rotas que só devem ser acessadas durante o processo de registro
 */
import { useAuthCheck } from '../hooks/useAuthCheck';
import { useEffect } from 'react';

interface RegisterGuardProps {
  children: React.ReactNode;
}

const RegisterGuard = ({ children }: RegisterGuardProps) => {
  const { isLoading, shouldRedirect, redirectTo, isAuthenticated, isPendingRegister } = useAuthCheck();
  const location = useLocation();
  
  // Log para debug
  useEffect(() => {
    console.log('RegisterGuard renderizado', { path: location.pathname });
  }, [location.pathname]);

  // Se estiver carregando, não renderiza nada
  if (isLoading) {
    return null;
  }

  // Se precisar redirecionar, faz o redirecionamento
  if (shouldRedirect && redirectTo) {
    // Verifica se já estamos na rota para a qual seria redirecionado
    // Isso evita loops de redirecionamento
    if (location.pathname === redirectTo) {
      return <>{children}</>;
    }
    return <Navigate to={redirectTo} replace />;
  }

  // Se não estiver autenticado, redireciona para login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver autenticado e sem registro pendente, redireciona para dashboard
  if (isAuthenticated && !isPendingRegister) {
    return <Navigate to="/dashboard" replace />;
  }

  // Se estiver autenticado e com registro pendente, permite o acesso
  return <>{children}</>;
};

export default RegisterGuard;
