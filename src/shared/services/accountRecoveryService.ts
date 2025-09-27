import { apiClient } from './api';

export interface SendEmailRecoveryResponse {
  status: boolean;
  message: string;
  session?: string;
}

export interface SendPhoneRecoveryResponse {
  status: boolean;
  message: string;
  session?: string;
}

export interface ConfirmRecoveryCodeResponse {
  status: boolean;
  message: string;
}

export interface VerifyHashResponse {
  status: boolean;
  message: string;
  flag?: string;
  data?: Record<string, unknown>;
}

export const accountRecoveryService = {
  /**
   * Envia um email de recuperação de senha
   * @param email Email do usuário
   */
  sendEmailRecovery: async (email: string): Promise<SendEmailRecoveryResponse> => {
    try {
      const response = await apiClient.post('/account-recovery/send-email-recovery', { email });
      return response as SendEmailRecoveryResponse;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Confirma o código de recuperação enviado por email e define nova senha
   * @param code Código de recuperação
   * @param password Nova senha
   * @param session ID da sessão de recuperação
   */
  confirmEmailRecoveryCode: async (code: string, password: string, session: string): Promise<ConfirmRecoveryCodeResponse> => {
    try {
      const response = await apiClient.post('/account-recovery/confirm-email-recovery-code', {
        code,
        password,
        session
      });
      return response as ConfirmRecoveryCodeResponse;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Envia um SMS de recuperação de senha
   * @param phone Número de telefone do usuário
   */
  sendPhoneRecovery: async (phone_number: string): Promise<SendPhoneRecoveryResponse> => {
    try {
      const response = await apiClient.post('/account-recovery/send-phone-recovery', { phone_number });
      return response as SendPhoneRecoveryResponse;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Confirma o código de recuperação enviado por SMS e define nova senha
   * @param code Código de recuperação
   * @param password Nova senha
   * @param session ID da sessão de recuperação
   */
  confirmPhoneRecoveryCode: async (code: string, password: string, session: string): Promise<ConfirmRecoveryCodeResponse> => {
    try {
      const response = await apiClient.post('/account-recovery/confirm-phone-recovery-code', {
        code,
        password,
        session
      });
      return response as ConfirmRecoveryCodeResponse;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Verifica se a hash de recuperação é válida
   * @param hash Hash de recuperação
   */
  verifyHash: async (hash: string): Promise<VerifyHashResponse> => {
    try {
      const response = await apiClient.post('/reset-account-now', { hash });
      return response as VerifyHashResponse;
    } catch (error) {
      throw error;
    }
  }
};