import React, { useEffect, useState } from 'react';
import { apiClient, interceptApiError } from '.';

/**
 * Exemplo de componente que utiliza o interceptor de erros
 */
const ExemploInterceptor: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Exemplo de chamada à API
      const response = await apiClient.get('/algum-endpoint');
      setData(response.data);
    } catch (err: any) {
      // Intercepta o erro para exibir notificação se for erro de conexão
      interceptApiError(err);
      
      // Continua tratando o erro normalmente no componente
      setError(err.message || 'Ocorreu um erro ao buscar os dados');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Exemplo de Uso do Interceptor</h2>
      
      {loading && <p>Carregando...</p>}
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchData}>Tentar novamente</button>
        </div>
      )}
      
      {data && (
        <div className="data-container">
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default ExemploInterceptor;