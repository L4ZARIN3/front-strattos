import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Home, ArrowLeft, Search } from 'lucide-react';
import Button from './Button';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate({ to: '/dashboard' });
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full text-center">
        {/* Ícone Principal - Placeholder para você preencher depois */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-lg">
              <Search className="w-16 h-16 text-blue-600" />
            </div>
            {/* Efeito de animação */}
            <div className="absolute inset-0 w-32 h-32 bg-gradient-to-br from-blue-200 to-blue-300 rounded-full animate-ping opacity-20"></div>
          </div>
        </div>

        {/* Título */}
        <div className="mb-6">
          <h1 className="text-6xl sm:text-7xl font-bold text-slate-900 mb-2">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-700 mb-4">
            Página não encontrada
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Ops! A página que você está procurando não existe ou foi movida.
          </p>
        </div>

        {/* Detalhes adicionais */}
        <div className="mb-8 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 mb-2">
            Possíveis causas:
          </p>
          <ul className="text-sm text-slate-600 space-y-1">
            <li>• A URL foi digitada incorretamente</li>
            <li>• A página foi removida ou movida</li>
            <li>• Você não tem permissão para acessar esta página</li>
          </ul>
        </div>

        {/* Botões de ação */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleGoHome}
            variant="primary"
            size="lg"
            className="flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Ir para Dashboard</span>
          </Button>
          
          <Button
            onClick={handleGoBack}
            variant="outline"
            size="lg"
            className="flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </Button>
        </div>

        {/* Informações adicionais */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            Precisa de ajuda? Entre em contato com o suporte.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;