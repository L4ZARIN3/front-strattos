import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface AlertMessageProps {
  type: AlertType;
  message: string;
  className?: string;
  onClose?: () => void;
}

const alertConfig = {
  success: {
    bgColor: 'bg-green-50',
    borderColor: 'border-green-500',
    textColor: 'text-green-700',
    iconColor: 'text-green-500',
    icon: CheckCircle,
  },
  error: {
    bgColor: 'bg-red-50',
    borderColor: 'border-red-500',
    textColor: 'text-red-700',
    iconColor: 'text-red-500',
    icon: AlertCircle,
  },
  warning: {
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-500',
    textColor: 'text-yellow-700',
    iconColor: 'text-yellow-500',
    icon: AlertTriangle,
  },
  info: {
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-500',
    textColor: 'text-blue-700',
    iconColor: 'text-blue-500',
    icon: Info,
  },
};

/**
 * Componente para exibir mensagens de alerta com diferentes tipos (sucesso, erro, aviso, informação)
 * Inclui ícone, mensagem e botão de fechar opcional
 */
export const AlertMessage: React.FC<AlertMessageProps> = ({
  type,
  message,
  className = '',
  onClose,
}) => {
  const config = alertConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={`${config.bgColor} border-l-4 ${config.borderColor} ${config.textColor} p-4 rounded-md mb-4 shadow-sm animate-fadeIn ${className}`}
      role="alert"
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <div className="flex items-start">
        <Icon className={`h-5 w-5 ${config.iconColor} mr-3 flex-shrink-0 mt-0.5`} aria-hidden="true" />
        <div className="flex-1">
          <span className="text-sm font-medium">{message}</span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={`ml-3 ${config.iconColor} hover:opacity-70 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${type === 'error' ? 'red' : type === 'success' ? 'green' : type === 'warning' ? 'yellow' : 'blue'}-500 rounded-full p-1`}
            aria-label="Fechar alerta"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default AlertMessage;