import { ApiError, ConnectionErrorType } from './api';

/**
 * Interceptor para erros de conexão
 * Este interceptor captura erros de conexão e exibe notificações apropriadas
 */
export class ErrorInterceptor {
  private static instance: ErrorInterceptor;
  private lastErrorTime: number = 0;
  private errorCooldown: number = 5000; // 5 segundos entre notificações do mesmo tipo
  private lastErrorType?: ConnectionErrorType;

  private constructor() {}

  /**
   * Obtém a instância única do interceptor
   */
  public static getInstance(): ErrorInterceptor {
    if (!ErrorInterceptor.instance) {
      ErrorInterceptor.instance = new ErrorInterceptor();
    }
    return ErrorInterceptor.instance;
  }

  /**
   * Intercepta um erro e exibe uma notificação se for um erro de conexão
   * @param error Erro capturado
   */
  public interceptError(error: unknown): void {
    if (!(error instanceof ApiError) || !error.connectionErrorType) {
      return;
    }

    const now = Date.now();
    const isSameErrorType = error.connectionErrorType === this.lastErrorType;
    const isWithinCooldown = now - this.lastErrorTime < this.errorCooldown;

    // Evita mostrar múltiplas notificações do mesmo tipo em um curto período
    if (isSameErrorType && isWithinCooldown) {
      return;
    }

    this.lastErrorTime = now;
    this.lastErrorType = error.connectionErrorType;

    this.showErrorNotification(error);
  }

  /**
   * Exibe uma notificação de erro
   * @param error Erro de API
   */
  private showErrorNotification(error: ApiError): void {
    // Aqui você pode integrar com o sistema de notificação da sua aplicação
    // Por exemplo, usando toast, alert, ou um componente de notificação personalizado
    
    console.error(`[Erro de Conexão] ${error.message}`);
    
    // Exemplo de implementação com alert (substitua por sua solução de notificação)
    alert(`Erro de Conexão: ${error.message}`);
    
    // Se você tiver uma biblioteca de notificações como react-toastify, use-a aqui
    // toast.error(error.message);
  }
}

/**
 * Função auxiliar para interceptar erros em qualquer parte da aplicação
 */
export function interceptApiError(error: unknown): void {
  ErrorInterceptor.getInstance().interceptError(error);
}