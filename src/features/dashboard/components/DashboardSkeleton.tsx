import React from 'react';

export const DashboardHomeSkeleton: React.FC = () => {
  return (
    <div role="status" aria-label="Carregando…" className="space-y-8 animate-pulse">
      {/* Header with App Selector - Matching DashboardPage */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <div className="h-6 sm:h-8 w-32 bg-slate-200 rounded mb-2" />
          <div className="h-4 sm:h-5 w-48 bg-slate-200 rounded" />
        </div>
        <div className="w-full sm:w-64">
          <div className="h-4 w-32 bg-slate-200 rounded mb-2" />
          <div className="h-10 w-full bg-slate-200 rounded" />
        </div>
      </div>

      {/* Balance Cards - Using Card component structure */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-3 sm:p-6">
              <div className="flex items-center min-w-0">
                <div className="p-2 sm:p-3 rounded-lg bg-slate-200 flex-shrink-0">
                  <div className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                  <div className="h-3 sm:h-4 w-20 bg-slate-200 rounded mb-2" />
                  <div className="h-5 sm:h-8 w-24 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Transactions by Method - Using Card component structure */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-3 py-3 sm:px-6 sm:py-4 border-b border-slate-100">
          <div className="h-5 sm:h-6 w-48 bg-slate-200 rounded mb-1" />
          <div className="h-3 sm:h-4 w-64 bg-slate-200 rounded" />
        </div>
        <div className="p-3 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-slate-50 rounded-lg gap-3 sm:gap-0"
              >
                <div className="flex items-center min-w-0 flex-1">
                  <div className="p-2 bg-white rounded-lg flex-shrink-0">
                    <div className="h-4 w-4 sm:h-5 sm:w-5 bg-slate-200 rounded" />
                  </div>
                  <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                    <div className="h-4 sm:h-5 w-32 bg-slate-200 rounded mb-1" />
                    <div className="h-3 sm:h-4 w-24 bg-slate-200 rounded" />
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center text-right gap-2 sm:gap-1">
                  <div className="h-4 sm:h-5 w-16 bg-slate-200 rounded" />
                  <div className="h-5 w-16 bg-slate-200 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Cards - Using Card component structure */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-3 sm:p-6">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="h-5 w-5 sm:h-6 sm:w-6 bg-slate-200 rounded" />
                </div>
                <div className="h-3 sm:h-4 w-16 bg-slate-200 rounded mb-1 mx-auto" />
                <div className="h-4 sm:h-6 w-12 bg-slate-200 rounded mx-auto" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Index Cards - Using Card component structure */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-3 py-3 sm:px-6 sm:py-4 border-b border-slate-100">
          <div className="h-5 sm:h-6 w-48 bg-slate-200 rounded mb-1" />
          <div className="h-3 sm:h-4 w-64 bg-slate-200 rounded" />
        </div>
        <div className="p-3 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="text-center p-3 sm:p-4 bg-slate-50 rounded-lg">
                <div className="h-3 sm:h-4 w-16 bg-slate-200 rounded mb-1 mx-auto" />
                <div className="h-4 sm:h-6 w-12 bg-slate-200 rounded mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};