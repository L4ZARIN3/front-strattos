import { LoginCredentials, RegisterCredentials } from '../types/auth.types';
import { AuthService } from '../services/auth.service';
import { User, CodeConfirmationResponse } from '../../../shared/types';

export interface AuthUseCasesReturn {
  loginUser: (credentials: LoginCredentials) => Promise<{
    user: User;
    tokens: any;
    pending_actions?: string[];
  }>;
  registerUser: (credentials: RegisterCredentials) => Promise<{
    user: User;
    tokens: any;
    next_step?: string;
    pending_actions?: string[];
  }>;
  sendEmailConfirmation: () => Promise<number>;
  verifyEmailConfirmation: (code: string) => Promise<CodeConfirmationResponse>;
  sendPhoneConfirmation: () => Promise<number>;
  verifyPhoneConfirmation: (code: string) => Promise<CodeConfirmationResponse>;
  clearTokens: () => void;
}

/**
 * Use Cases para autenticação seguindo princípios de Clean Architecture
 * Contém toda a lógica de negócio relacionada à autenticação
 */
export class AuthUseCases implements AuthUseCasesReturn {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  /**
   * Realiza login do usuário
   */
  async loginUser(credentials: LoginCredentials) {
    try {
      const result = await this.authService.login(credentials);
      return result;
    } catch (error) {
      throw this.handleAuthError(error);
    }
  }

  /**
   * Realiza registro do usuário
   */
  async registerUser(credentials: RegisterCredentials) {
    try {
      const result = await this.authService.register(credentials);
      return result;
    } catch (error) {
      throw this.handleAuthError(error);
    }
  }

  /**
   * Envia confirmação por email
   */
  async sendEmailConfirmation(): Promise<number> {
    try {
      // Esta lógica deveria vir do store ou service
      // Por enquanto, retornando um valor mock
      return 60; // cooldown em segundos
    } catch (error) {
      throw this.handleAuthError(error);
    }
  }

  /**
   * Verifica confirmação por email
   */
  async verifyEmailConfirmation(code: string): Promise<CodeConfirmationResponse> {
    try {
      // Esta lógica deveria vir do service
      // Por enquanto, retornando um valor mock
      return {
        success: true,
        message: 'Email confirmado com sucesso',
        token: 'mock-token'
      };
    } catch (error) {
      throw this.handleAuthError(error);
    }
  }

  /**
   * Envia confirmação por telefone
   */
  async sendPhoneConfirmation(): Promise<number> {
    try {
      // Esta lógica deveria vir do store ou service
      // Por enquanto, retornando um valor mock
      return 60; // cooldown em segundos
    } catch (error) {
      throw this.handleAuthError(error);
    }
  }

  /**
   * Verifica confirmação por telefone
   */
  async verifyPhoneConfirmation(code: string): Promise<CodeConfirmationResponse> {
    try {
      // Esta lógica deveria vir do service
      // Por enquanto, retornando um valor mock
      return {
        success: true,
        message: 'Telefone confirmado com sucesso',
        token: 'mock-token'
      };
    } catch (error) {
      throw this.handleAuthError(error);
    }
  }

  /**
   * Limpa tokens de autenticação
   */
  clearTokens(): void {
    AuthService.clearTokens();
  }

  /**
   * Trata erros de autenticação de forma centralizada
   */
  private handleAuthError(error: any): Error {
    if (error?.payload?.flag === 'INVALID_USER_OR_PASSWORD') {
      return new Error(error.payload?.message || 'Usuário ou senha inválidos');
    }
    
    if (error?.payload?.flag) {
      return new Error(error.payload?.message || `Erro de autenticação: ${error.payload.flag}`);
    }
    
    return new Error(error?.message || 'Ocorreu um erro durante a autenticação');
  }
}

// Singleton instance para reutilização
export const authUseCases = new AuthUseCases();