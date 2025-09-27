import React from 'react';
import { FacebookSkeleton } from './SkeletonLoader';

// Template para listas de dados
export const ListSkeleton: React.FC<{ items?: number }> = ({ items = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center space-x-4">
            <FacebookSkeleton className="h-12 w-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <FacebookSkeleton className="h-4 w-3/4" />
              <FacebookSkeleton className="h-3 w-1/2" />
            </div>
            <FacebookSkeleton className="h-8 w-20 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

// Template para formulários
export const FormSkeleton: React.FC<{ fields?: number }> = ({ fields = 4 }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <FacebookSkeleton className="h-8 w-48 mb-6" />
      <div className="space-y-6">
        {Array.from({ length: fields }).map((_, index) => (
          <div key={index} className="space-y-2">
            <FacebookSkeleton className="h-4 w-24" />
            <FacebookSkeleton className="h-12 w-full rounded-lg" />
          </div>
        ))}
        <div className="flex justify-end space-x-3 pt-4">
          <FacebookSkeleton className="h-10 w-24 rounded-lg" />
          <FacebookSkeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

// Template para cards de conteúdo
export const ContentCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center space-x-3 mb-4">
        <FacebookSkeleton className="h-10 w-10 rounded-lg" />
        <div className="space-y-2">
          <FacebookSkeleton className="h-5 w-32" />
          <FacebookSkeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="space-y-3">
        <FacebookSkeleton className="h-4 w-full" />
        <FacebookSkeleton className="h-4 w-5/6" />
        <FacebookSkeleton className="h-4 w-3/4" />
      </div>
      <div className="flex justify-between items-center mt-6">
        <FacebookSkeleton className="h-8 w-20 rounded-lg" />
        <FacebookSkeleton className="h-8 w-8 rounded-full" />
      </div>
    </div>
  );
};

// Template para tabelas
export const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({ 
  rows = 5, 
  columns = 4 
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-200 p-4">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, index) => (
            <FacebookSkeleton key={index} className="h-4 w-20" />
          ))}
        </div>
      </div>
      
      {/* Rows */}
      <div className="divide-y divide-slate-200">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="p-4">
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <FacebookSkeleton key={colIndex} className="h-4 w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};