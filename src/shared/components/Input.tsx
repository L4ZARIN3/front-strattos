import { InputHTMLAttributes, forwardRef, ReactNode } from 'react';
import { cn } from '../../shared/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  autoComplete?: string;
  noWrapper?: boolean;
  addon?: {
    text?: string;
    icon?: ReactNode;
    position?: 'left' | 'right';
  };
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, icon, addon, noWrapper, ...props }, ref) => {
    const hasLeftAddon = addon && addon.position !== 'right';
    const hasRightAddon = addon && addon.position === 'right';
    
    const inputElement = (
      <div className="relative flex">
        {/* Left Addon */}
        {hasLeftAddon && (
          <div className={cn(
            'inline-flex items-center px-3 text-sm text-slate-500 bg-slate-50 border border-r-0 border-slate-300 rounded-l-lg',
            error && 'border-red-500'
          )}>
            {addon.icon && (
              <div className="text-slate-400">
                {addon.icon}
              </div>
            )}
            {addon.text && (
              <span className={cn(addon.icon && 'ml-1')}>
                {addon.text}
              </span>
            )}
          </div>
        )}

        {/* Input Container */}
        <div className="relative flex-1">
          {icon && !hasLeftAddon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <div className="text-slate-400">
                {icon}
              </div>
            </div>
          )}
          <input
            className={cn(
              'block w-full px-3 py-2 border border-slate-300 text-sm placeholder-slate-400',
              'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
              'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
              error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
              // Rounded corners based on addon position
              hasLeftAddon && hasRightAddon && 'rounded-none',
              hasLeftAddon && !hasRightAddon && 'rounded-l-none rounded-r-lg',
              !hasLeftAddon && hasRightAddon && 'rounded-l-lg rounded-r-none',
              !hasLeftAddon && !hasRightAddon && 'rounded-lg',
              // Padding adjustments
              icon && !hasLeftAddon && 'pl-10',
              className
            )}
            ref={ref}
            {...props}
          />
        </div>

        {/* Right Addon */}
        {hasRightAddon && (
          <div className={cn(
            'inline-flex items-center px-3 text-sm text-slate-500 bg-slate-50 border border-l-0 border-slate-300 rounded-r-lg',
            error && 'border-red-500'
          )}>
            {addon.icon && (
              <div className="text-slate-400">
                {addon.icon}
              </div>
            )}
            {addon.text && (
              <span className={cn(addon.icon && 'ml-1')}>
                {addon.text}
              </span>
            )}
          </div>
        )}
      </div>
    );

    if (noWrapper) {
      return inputElement;
    }

    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
        {inputElement}
        {hint && !error && (
          <p className="text-xs text-slate-500">{hint}</p>
        )}
        {error && (
          <p className="text-xs font-medium text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;