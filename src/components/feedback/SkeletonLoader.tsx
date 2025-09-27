import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

interface SkeletonTextProps {
  lines?: number;
  className?: string;
  lastLineWidth?: string;
}

interface SkeletonCardProps {
  className?: string;
  showHeader?: boolean;
  showFooter?: boolean;
}

interface SkeletonButtonProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

interface FacebookSkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

interface FacebookSkeletonFieldProps {
  label?: boolean;
  className?: string;
}

interface FacebookSkeletonProfileProps {
  className?: string;
}

interface FacebookSkeletonSecurityCardProps {
  className?: string;
}

// Componente base do skeleton no estilo Facebook com shimmer effect
export const FacebookSkeleton: React.FC<FacebookSkeletonProps> = ({ 
  className = '', 
  width = 'w-full', 
  height = 'h-4',
  rounded = 'md'
}) => {
  const roundedClass = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  }[rounded];

  return (
    <div 
      className={`relative overflow-hidden bg-slate-200 ${width} ${height} ${roundedClass} ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
};

// Skeleton para campos de formulário individuais
export const FacebookSkeletonField: React.FC<FacebookSkeletonFieldProps> = ({ 
  label = true,
  className = ''
}) => {
  return (
    <div className={`group ${className}`}>
      {label && (
        <FacebookSkeleton width="w-16" height="h-4" className="mb-2" />
      )}
      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
        <FacebookSkeleton width="w-full" height="h-5" />
      </div>
    </div>
  );
};

// Skeleton para o card de perfil completo
export const FacebookSkeletonProfile: React.FC<FacebookSkeletonProfileProps> = ({ 
  className = ''
}) => {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>
      <div className="p-6 sm:p-8">
        {/* Header do card */}
        <div className="flex items-center space-x-3 mb-6">
          <FacebookSkeleton width="w-9" height="h-9" rounded="lg" />
          <div className="flex-1">
            <FacebookSkeleton width="w-48" height="h-6" className="mb-2" />
            <FacebookSkeleton width="w-32" height="h-4" />
          </div>
        </div>
        
        {/* Grid de campos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <FacebookSkeletonField />
            <FacebookSkeletonField />
            <FacebookSkeletonField />
          </div>
          
          <div className="space-y-6">
            <FacebookSkeletonField />
            <FacebookSkeletonField />
            <FacebookSkeletonField />
          </div>
        </div>
      </div>
    </div>
  );
};

// Skeleton para cards de segurança
export const FacebookSkeletonSecurityCard: React.FC<FacebookSkeletonSecurityCardProps> = ({ 
  className = ''
}) => {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>
      <div className="p-6 text-center space-y-4">
        <div className="flex justify-center">
          <FacebookSkeleton width="w-14" height="h-14" rounded="xl" />
        </div>
        <div>
          <FacebookSkeleton width="w-24" height="h-6" className="mb-2 mx-auto" />
          <FacebookSkeleton width="w-32" height="h-4" className="mx-auto" />
        </div>
        <FacebookSkeleton width="w-full" height="h-10" rounded="md" />
      </div>
    </div>
  );
};

// Componentes originais mantidos para compatibilidade
export const Skeleton: React.FC<SkeletonProps> = ({ 
  className = '', 
  width = 'w-full', 
  height = 'h-4',
  rounded = 'md'
}) => {
  const roundedClass = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  }[rounded];

  return (
    <div 
      className={`animate-pulse bg-slate-200 ${width} ${height} ${roundedClass} ${className}`}
    />
  );
};

export const SkeletonText: React.FC<SkeletonTextProps> = ({ 
  lines = 3, 
  className = '',
  lastLineWidth = 'w-3/4'
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          width={index === lines - 1 ? lastLineWidth : 'w-full'}
          height="h-4"
        />
      ))}
    </div>
  );
};

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ 
  className = '',
  showHeader = true,
  showFooter = true
}) => {
  return (
    <div className={`bg-white rounded-lg border border-slate-200 p-6 ${className}`}>
      {showHeader && (
        <div className="flex items-center space-x-4 mb-4">
          <Skeleton width="w-12" height="h-12" rounded="full" />
          <div className="flex-1">
            <Skeleton width="w-1/3" height="h-5" className="mb-2" />
            <Skeleton width="w-1/2" height="h-4" />
          </div>
        </div>
      )}
      
      <SkeletonText lines={3} />
      
      {showFooter && (
        <div className="flex justify-between items-center mt-6">
          <Skeleton width="w-20" height="h-8" />
          <Skeleton width="w-24" height="h-8" />
        </div>
      )}
    </div>
  );
};

export const SkeletonButton: React.FC<SkeletonButtonProps> = ({ 
  className = '',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'h-8 w-20',
    md: 'h-10 w-24',
    lg: 'h-12 w-32'
  }[size];

  return (
    <Skeleton 
      className={`${sizeClasses} ${className}`}
      rounded="md"
    />
  );
};

export const SkeletonProfileCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div className="p-6 sm:p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Skeleton width="w-9" height="h-9" rounded="lg" />
          <div className="flex-1">
            <Skeleton width="w-48" height="h-6" className="mb-2" />
            <Skeleton width="w-32" height="h-4" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="group">
                <Skeleton width="w-16" height="h-4" className="mb-2" />
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <Skeleton width="w-full" height="h-5" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="group">
                <Skeleton width="w-20" height="h-4" className="mb-2" />
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <Skeleton width="w-full" height="h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonSecurityCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div className="p-6 text-center space-y-4">
        <div className="flex justify-center">
          <Skeleton width="w-14" height="h-14" rounded="xl" />
        </div>
        <div>
          <Skeleton width="w-24" height="h-6" className="mb-2 mx-auto" />
          <Skeleton width="w-32" height="h-4" className="mx-auto" />
        </div>
        <Skeleton width="w-full" height="h-10" rounded="md" />
      </div>
    </div>
  );
};

export default Skeleton;