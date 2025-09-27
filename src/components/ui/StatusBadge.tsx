import React from 'react';

export type StatusType = 'completed' | 'pending' | 'failed' | 'processing' | 'cancelled';

export interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  customLabel?: string;
}

const statusConfig = {
  completed: {
    label: 'Concluído',
    className: 'text-green-600 bg-green-50 border-green-200',
  },
  pending: {
    label: 'Pendente',
    className: 'text-yellow-600 bg-yellow-50 border-yellow-200',
  },
  failed: {
    label: 'Falhou',
    className: 'text-red-600 bg-red-50 border-red-200',
  },
  processing: {
    label: 'Processando',
    className: 'text-blue-600 bg-blue-50 border-blue-200',
  },
  cancelled: {
    label: 'Cancelado',
    className: 'text-slate-600 bg-slate-50 border-slate-200',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = '',
  customLabel,
}) => {
  const config = statusConfig[status] || statusConfig.cancelled;
  const label = customLabel || config.label;

  return (
    <span
      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${config.className} ${className}`}
    >
      {label}
    </span>
  );
};

export default StatusBadge;