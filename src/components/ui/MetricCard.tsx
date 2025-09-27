import React from 'react';
import { LucideIcon } from 'lucide-react';
import Card from '../../shared/components/Card';

export interface MetricCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  color?: string;
  bgColor?: string;
  className?: string;
  onClick?: () => void;
  isLoading?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon: Icon,
  color = 'text-blue-600',
  bgColor = 'bg-blue-50',
  className = '',
  onClick,
  isLoading = false,
}) => {
  const displayValue = typeof value === 'number' ? value.toLocaleString('pt-BR') : value;

  return (
    <Card 
      className={`hover:shadow-lg transition-shadow ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      <div className="flex items-center min-w-0">
        {Icon && (
          <div className={`p-2 sm:p-3 rounded-lg ${bgColor} flex-shrink-0`}>
            <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${color}`} />
          </div>
        )}
        <div className={`${Icon ? 'ml-3 sm:ml-4' : ''} min-w-0 flex-1`}>
          <p className="text-xs sm:text-sm font-medium text-slate-600 truncate">
            {title}
          </p>
          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-6 sm:h-8 bg-slate-200 rounded mt-1"></div>
            </div>
          ) : (
            <p className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
              {displayValue}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;