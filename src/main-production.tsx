import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './styles/skeleton-transitions.css';

// Versão sem StrictMode para testar em "produção"
createRoot(document.getElementById('root')!).render(
  <App />
);