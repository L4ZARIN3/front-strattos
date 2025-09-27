import React from 'react';
import { Shield, ArrowLeft, Home } from 'lucide-react';
import Button from '../../shared/components/Button';

interface LocationState {
  from?: string;
  reason?: string;
  requiredRoles?: string[];
  requiredPermissions?: string[];
}

/**
 * Página exibida quando o usuário não tem permissão para acessar uma rota
 */
export const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  const handleGoBack = () => {
    if (state?.from) {
      navigate(-1);
    } else {
      console.log('22222222222222222222222');
      navigate('/dashboard');
    }
  };

  const handleGoHome = () => {
    console.log('1111111111111111111111');
    navigate('/dashboard');
  };

  const getErrorMessage = () => {
    if (state?.reason === 'insufficient_permissions') {
      return 'Você não possui as permissões necessárias para acessar esta página.';
    }
    return 'Acesso negado. Você não tem autorização para visualizar este conteúdo.';
  };

  const getRequiredInfo = () => {
    const { requiredRoles, requiredPermissions } = state || {};
    
    if (!requiredRoles?.length && !requiredPermissions?.length) {
      return null;
    }

    return (
      <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-600">
        <p className="font-medium mb-2">Requisitos de acesso:</p>
        {requiredRoles?.length && (
          <p>• Roles necessárias: {requiredRoles.join(', ')}</p>
        )}
        {requiredPermissions?.length && (
          <p>• Permissões necessárias: {requiredPermissions.join(', ')}</p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Ícone */}
        <div className="flex justify-center">
          <div className="bg-red-100 p-4 rounded-full">
            <Shield className="h-12 w-12 text-red-600" />
          </div>
        </div>

        {/* Título e mensagem */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">
            Acesso Negado
          </h1>
          <p className="text-slate-600">
            {getErrorMessage()}
          </p>
        </div>

        {/* Informações de requisitos */}
        {getRequiredInfo()}

        {/* Ações */}
        <div className="space-y-3">
          <Button
            onClick={handleGoBack}
            variant="outline"
            className="w-full"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          
          <Button
            onClick={handleGoHome}
            className="w-full"
          >
            <Home className="h-4 w-4 mr-2" />
            Ir para Dashboard
          </Button>
        </div>

        {/* Informação adicional */}
        <p className="text-xs text-slate-500">
          Se você acredita que deveria ter acesso a esta página, 
          entre em contato com o administrador do sistema.
        </p>
      </div>
    </div>
  );
};

export default UnauthorizedPage;