import React, { ReactNode } from 'react';
import { cn } from '../../shared/utils';

interface TextProps {
  children: ReactNode;
  className?: string;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';
}

const Text = React.memo<TextProps>(({ children, className, as = 'p' }) => {
  const Component = as;
  
  return (
    <Component className={cn('text-slate-700', className)}>
      {children}
    </Component>
  );
});

Text.displayName = 'Text';

export default Text;