import React, { useState, useCallback, useMemo } from 'react';
import { useNavigate, useLocation, Outlet } from '@tanstack/react-router';
import { useAuthStore } from '../../features/auth/store/auth.store';
import {
  Home,
  LogOut,
  User as UserIcon,
  Plug,
  CreditCard,
  Menu,
  X
} from 'lucide-react';

// Componente Layout puro (não memoizado aqui - será memoizado na exportação)
function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Memoizar dados do usuário para evitar re-renderizações desnecessárias
  const displayName = useMemo(() => {
    const fullName = user?.name;
    if (!fullName) return 'Usuário';
    return fullName.split(' ')[0];
  }, [user?.name]);

  const navigation = useMemo(() => [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Perfil', href: '/dashboard/settings/profile', icon: UserIcon },
    { name: 'Integração', href: '/settings/integration', icon: Plug },
  ], []);

  const handleLogout = useCallback(() => {
    logout();
    navigate({ to: '/login' });
  }, [logout, navigate]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 max-w-none">
            <div className="flex items-center">
              <CreditCard className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <span className="ml-2 text-lg sm:text-xl font-bold text-slate-900">Strattos Pay</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-sm text-slate-600 truncate max-w-32">Olá, {displayName}</span>
              <button
                onClick={handleLogout}
                className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 bg-white shadow-sm border-r border-slate-200 min-h-screen">
          <nav className="mt-8 px-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate({ to: item.href })}
                      className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive
                          ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                    >
                      <Icon className="mr-3 h-5 w-5" />
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div className="fixed inset-0 bg-slate-600 bg-opacity-75" onClick={closeMobileMenu} />
            <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-lg z-50">
              <div className="p-4 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <CreditCard className="h-6 w-6 text-blue-600" />
                    <span className="ml-2 text-lg font-bold text-slate-900">Strattos Pay</span>
                  </div>
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center mb-6">
                  <span className="text-sm text-slate-600">Olá, {displayName}</span>
                  <button
                    onClick={handleLogout}
                    className="ml-auto p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
                <nav>
                  <ul className="space-y-2">
                    {navigation.map((item) => {
                      const Icon = item.icon;
                      const isActive = location.pathname === item.href;
                      return (
                        <li key={item.name}>
                          <button
                            onClick={() => {
                              navigate({ to: item.href });
                              closeMobileMenu();
                            }}
                            className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive
                                ? 'bg-blue-50 text-blue-700'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                              }`}
                          >
                            <Icon className="mr-3 h-5 w-5" />
                            {item.name}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default React.memo(Layout);