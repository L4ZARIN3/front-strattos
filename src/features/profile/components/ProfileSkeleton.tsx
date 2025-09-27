import React from 'react';

export const ProfileSkeleton: React.FC = () => {
  return (
    <div role="status" aria-label="Carregando…" className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 animate-pulse">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-slate-200 rounded-lg">
              <div className="h-6 w-6" />
            </div>
            <div>
              <div className="h-6 sm:h-8 w-64 bg-slate-200 rounded mb-2" />
              <div className="h-4 w-80 bg-slate-200 rounded" />
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* User Info Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-6 sm:p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-slate-200 rounded-lg">
                  <div className="h-5 w-5" />
                </div>
                <div>
                  <div className="h-5 w-48 bg-slate-200 rounded mb-2" />
                  <div className="h-4 w-32 bg-slate-200 rounded" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {/* Personal Info Fields - Left Column */}
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={`left-${index}`}>
                      <div className="h-4 w-16 bg-slate-200 rounded mb-2" />
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="h-4 w-full bg-slate-200 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-6">
                  {/* Personal Info Fields - Right Column */}
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={`right-${index}`}>
                      <div className="h-4 w-20 bg-slate-200 rounded mb-2" />
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        {index === 2 ? (
                          <div className="flex items-center space-x-2">
                            <div className="h-4 w-4 bg-slate-200 rounded" />
                            <div className="h-4 w-24 bg-slate-200 rounded" />
                          </div>
                        ) : (
                          <div className="h-4 w-full bg-slate-200 rounded" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-slate-200 rounded-lg">
                <div className="h-5 w-5" />
              </div>
              <div>
                <div className="h-5 w-56 bg-slate-200 rounded mb-2" />
                <div className="h-4 w-72 bg-slate-200 rounded" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-6 text-center space-y-4">
                    <div className="flex justify-center">
                      <div className="p-3 bg-slate-200 rounded-xl">
                        <div className="h-8 w-8" />
                      </div>
                    </div>
                    <div>
                      <div className="h-5 w-32 bg-slate-200 rounded mb-2 mx-auto" />
                      <div className="h-4 w-48 bg-slate-200 rounded mx-auto" />
                    </div>
                    <div className="h-10 w-full bg-slate-200 rounded" />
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