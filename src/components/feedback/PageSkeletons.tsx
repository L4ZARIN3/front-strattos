import React from 'react';
import { FacebookSkeleton } from './SkeletonLoader';

// ============================================================================
// SKELETON PARA PÁGINAS ESPECÍFICAS
// ============================================================================

/**
 * Skeleton para página de usuários/clientes
 */
export const UsersPageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header com filtros */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <FacebookSkeleton className="h-8 w-48" />
          <FacebookSkeleton className="h-4 w-32" />
        </div>
        <div className="flex gap-3">
          <FacebookSkeleton className="h-10 w-32" />
          <FacebookSkeleton className="h-10 w-24" />
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <FacebookSkeleton key={i} className="h-9 w-20" />
        ))}
      </div>

      {/* Lista de usuários */}
      <div className="bg-white rounded-lg border">
        {/* Header da tabela */}
        <div className="p-4 border-b">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <FacebookSkeleton key={i} className="h-4 w-16" />
            ))}
          </div>
        </div>

        {/* Linhas da tabela */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="p-4 border-b last:border-b-0">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              {/* Avatar + Nome */}
              <div className="flex items-center space-x-3">
                <FacebookSkeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-1">
                  <FacebookSkeleton className="h-4 w-24" />
                  <FacebookSkeleton className="h-3 w-32" />
                </div>
              </div>
              
              {/* Outras colunas */}
              <FacebookSkeleton className="h-4 w-20" />
              <FacebookSkeleton className="h-4 w-16" />
              <FacebookSkeleton className="h-6 w-16 rounded-full" />
              <FacebookSkeleton className="h-8 w-8 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Paginação */}
      <div className="flex justify-between items-center">
        <FacebookSkeleton className="h-4 w-32" />
        <div className="flex space-x-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <FacebookSkeleton key={i} className="h-8 w-8 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton para página de transações
 */
export const TransactionsPageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header com métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <FacebookSkeleton className="h-4 w-20" />
                <FacebookSkeleton className="h-6 w-24" />
                <FacebookSkeleton className="h-3 w-16" />
              </div>
              <FacebookSkeleton className="h-8 w-8 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Filtros e busca */}
      <div className="bg-white p-4 rounded-lg border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <FacebookSkeleton className="h-10 w-full" />
          <FacebookSkeleton className="h-10 w-full" />
          <FacebookSkeleton className="h-10 w-full" />
          <FacebookSkeleton className="h-10 w-24" />
        </div>
      </div>

      {/* Lista de transações */}
      <div className="bg-white rounded-lg border">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="p-4 border-b last:border-b-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <FacebookSkeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <FacebookSkeleton className="h-4 w-32" />
                  <FacebookSkeleton className="h-3 w-24" />
                  <FacebookSkeleton className="h-3 w-20" />
                </div>
              </div>
              <div className="text-right space-y-2">
                <FacebookSkeleton className="h-5 w-20" />
                <FacebookSkeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Skeleton para página de relatórios
 */
export const ReportsPageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <FacebookSkeleton className="h-8 w-40" />
          <FacebookSkeleton className="h-4 w-56" />
        </div>
        <div className="flex gap-3">
          <FacebookSkeleton className="h-10 w-32" />
          <FacebookSkeleton className="h-10 w-28" />
        </div>
      </div>

      {/* Filtros de período */}
      <div className="bg-white p-4 rounded-lg border">
        <div className="flex flex-wrap gap-4">
          <FacebookSkeleton className="h-10 w-40" />
          <FacebookSkeleton className="h-10 w-40" />
          <FacebookSkeleton className="h-10 w-24" />
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border">
          <div className="space-y-4">
            <FacebookSkeleton className="h-6 w-32" />
            <FacebookSkeleton className="h-64 w-full rounded" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="space-y-4">
            <FacebookSkeleton className="h-6 w-28" />
            <FacebookSkeleton className="h-64 w-full rounded" />
          </div>
        </div>
      </div>

      {/* Tabela de dados */}
      <div className="bg-white rounded-lg border">
        <div className="p-4 border-b">
          <FacebookSkeleton className="h-6 w-36" />
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="p-4 border-b last:border-b-0">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <FacebookSkeleton className="h-4 w-20" />
              <FacebookSkeleton className="h-4 w-24" />
              <FacebookSkeleton className="h-4 w-16" />
              <FacebookSkeleton className="h-4 w-18" />
              <FacebookSkeleton className="h-4 w-14" />
              <FacebookSkeleton className="h-4 w-22" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Skeleton para página de configurações
 */
export const SettingsPageSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar de navegação */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-lg border p-4">
          <FacebookSkeleton className="h-6 w-24 mb-4" />
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <FacebookSkeleton className="h-4 w-4" />
                <FacebookSkeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="lg:col-span-3 space-y-6">
        {/* Seção de perfil */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center space-x-4 mb-6">
            <FacebookSkeleton className="h-16 w-16 rounded-full" />
            <div className="space-y-2">
              <FacebookSkeleton className="h-6 w-32" />
              <FacebookSkeleton className="h-4 w-48" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <FacebookSkeleton className="h-4 w-20" />
                <FacebookSkeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Seção de notificações */}
        <div className="bg-white rounded-lg border p-6">
          <FacebookSkeleton className="h-6 w-32 mb-4" />
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="space-y-1">
                  <FacebookSkeleton className="h-4 w-36" />
                  <FacebookSkeleton className="h-3 w-48" />
                </div>
                <FacebookSkeleton className="h-6 w-12 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Seção de segurança */}
        <div className="bg-white rounded-lg border p-6">
          <FacebookSkeleton className="h-6 w-24 mb-4" />
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FacebookSkeleton className="h-8 w-8 rounded" />
                  <div className="space-y-1">
                    <FacebookSkeleton className="h-4 w-28" />
                    <FacebookSkeleton className="h-3 w-40" />
                  </div>
                </div>
                <FacebookSkeleton className="h-8 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton para página de produtos/serviços
 */
export const ProductsPageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header com ações */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <FacebookSkeleton className="h-8 w-36" />
          <FacebookSkeleton className="h-4 w-48" />
        </div>
        <FacebookSkeleton className="h-10 w-32" />
      </div>

      {/* Filtros e busca */}
      <div className="flex flex-col sm:flex-row gap-4">
        <FacebookSkeleton className="h-10 flex-1" />
        <FacebookSkeleton className="h-10 w-32" />
        <FacebookSkeleton className="h-10 w-28" />
      </div>

      {/* Grid de produtos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg border overflow-hidden">
            <FacebookSkeleton className="h-48 w-full" />
            <div className="p-4 space-y-3">
              <FacebookSkeleton className="h-5 w-full" />
              <FacebookSkeleton className="h-4 w-3/4" />
              <div className="flex justify-between items-center">
                <FacebookSkeleton className="h-6 w-20" />
                <FacebookSkeleton className="h-6 w-16 rounded-full" />
              </div>
              <FacebookSkeleton className="h-9 w-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Paginação */}
      <div className="flex justify-center">
        <div className="flex space-x-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <FacebookSkeleton key={i} className="h-10 w-10 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton para página de detalhes (produto, usuário, etc.)
 */
export const DetailPageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2">
        <FacebookSkeleton className="h-4 w-16" />
        <FacebookSkeleton className="h-4 w-4" />
        <FacebookSkeleton className="h-4 w-20" />
        <FacebookSkeleton className="h-4 w-4" />
        <FacebookSkeleton className="h-4 w-24" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conteúdo principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <FacebookSkeleton className="h-8 w-64" />
                <FacebookSkeleton className="h-4 w-48" />
                <div className="flex items-center space-x-4">
                  <FacebookSkeleton className="h-6 w-20 rounded-full" />
                  <FacebookSkeleton className="h-4 w-32" />
                </div>
              </div>
              <div className="flex space-x-2">
                <FacebookSkeleton className="h-9 w-24" />
                <FacebookSkeleton className="h-9 w-20" />
              </div>
            </div>
          </div>

          {/* Conteúdo detalhado */}
          <div className="bg-white rounded-lg border p-6">
            <FacebookSkeleton className="h-6 w-32 mb-4" />
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i}>
                  <FacebookSkeleton className="h-4 w-full mb-2" />
                  <FacebookSkeleton className="h-4 w-5/6 mb-2" />
                  <FacebookSkeleton className="h-4 w-4/6" />
                </div>
              ))}
            </div>
          </div>

          {/* Galeria/Imagens */}
          <div className="bg-white rounded-lg border p-6">
            <FacebookSkeleton className="h-6 w-24 mb-4" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <FacebookSkeleton key={i} className="h-24 w-full rounded" />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Informações rápidas */}
          <div className="bg-white rounded-lg border p-6">
            <FacebookSkeleton className="h-6 w-28 mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex justify-between">
                  <FacebookSkeleton className="h-4 w-20" />
                  <FacebookSkeleton className="h-4 w-24" />
                </div>
              ))}
            </div>
          </div>

          {/* Ações */}
          <div className="bg-white rounded-lg border p-6">
            <FacebookSkeleton className="h-6 w-20 mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <FacebookSkeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          </div>

          {/* Relacionados */}
          <div className="bg-white rounded-lg border p-6">
            <FacebookSkeleton className="h-6 w-32 mb-4" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex space-x-3">
                  <FacebookSkeleton className="h-12 w-12 rounded" />
                  <div className="flex-1 space-y-2">
                    <FacebookSkeleton className="h-4 w-full" />
                    <FacebookSkeleton className="h-3 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};