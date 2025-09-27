# Interceptor de Erros de Conexão

## Visão Geral

O interceptor de erros de conexão foi implementado para detectar e tratar erros relacionados à conectividade com a API, como:

- Falhas de rede (sem conexão com a internet)
- Timeouts (servidor demorando muito para responder)
- Servidor indisponível (erros 500, 502, 503)
- Outros erros de conexão

## Como Funciona

O interceptor foi implementado em duas partes principais:

1. **Detecção de Erros**: Implementada diretamente no cliente de API (`ApiClient`), que identifica o tipo de erro de conexão e adiciona essa informação ao objeto `ApiError`.

2. **Tratamento de Erros**: Implementado no `ErrorInterceptor`, que exibe notificações apropriadas para o usuário com base no tipo de erro.

## Como Usar

### Capturando Erros em Componentes

```typescript
import { interceptApiError } from '../shared/services';

// Em qualquer componente ou serviço
try {
  await apiClient.get('/endpoint');
} catch (error) {
  // Intercepta o erro e exibe notificação se for um erro de conexão
  interceptApiError(error);
  
  // Continue tratando o erro normalmente
  // ...
}
```

### Personalizando as Notificações

Por padrão, o interceptor usa `alert()` para exibir as notificações. Para integrar com sua biblioteca de notificações preferida (como react-toastify, antd, etc.), modifique o método `showErrorNotification` no arquivo `errorInterceptor.ts`.

## Tipos de Erros

O interceptor identifica os seguintes tipos de erros:

- `NETWORK_ERROR`: Falha na conexão de rede
- `TIMEOUT`: A requisição excedeu o tempo limite
- `SERVER_UNAVAILABLE`: O servidor está indisponível (erros 500, 502, 503)
- `UNKNOWN`: Outros erros de conexão não identificados