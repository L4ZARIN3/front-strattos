import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração para testar sem StrictMode
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index-production.html'
      }
    }
  },
  server: {
    port: 5174
  }
});