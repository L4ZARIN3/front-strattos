import React, { ReactNode } from 'react';
import { cn } from '../../shared/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

const Card = React.memo<CardProps>(({ children, className, title, subtitle }) => {
  return (
    <div className={cn(
      'bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden',
      className
    )}>
      {(title || subtitle) && (
        <div className="px-3 py-3 sm:px-6 sm:py-4 border-b border-slate-100">
          {title && (
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 truncate">{title}</h3>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 mt-1 truncate">{subtitle}</p>
          )}
        </div>
      )}
      <div className="p-3 sm:p-6">
        {children}
      </div>
    </div>
  );
});

Card.displayName = 'Card';

export default Card;