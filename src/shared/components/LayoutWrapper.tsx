import React from 'react';
import Layout from './DashboardLayout';

/**
 * LayoutWrapper - Componente que envolve o Layout e utiliza o Outlet do React Router
 * para renderizar as páginas filhas sem remontar o Layout a cada navegação.
 * Memoizado para evitar re-renderizações desnecessárias.
 */
const LayoutWrapper = React.memo(function LayoutWrapper() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
});

export default LayoutWrapper;