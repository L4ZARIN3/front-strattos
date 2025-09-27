import { apiClient, ApiResponse } from './api';
import type { Application } from '../types';

// Request/Response types for API operations
interface RegenerateKeysRequest {
  appId: string;
  otp: string;
}

interface RegenerateKeysResponse {
  publicKey: string;
  secretKey: string;
}

interface UpdatePermissionsRequest {
  appId: string;
  permissions: string[];
  otp: string;
}

interface UpdateWebhookRequest {
  appId: string;
  webhookUrl: string;
  webhookEvents: string[];
  otp: string;
}

interface UpdateWhitelistRequest {
  appId: string;
  whitelistedIps: string[];
  otp: string;
}

class ApplicationService {
  /**
   * Regenera as chaves de API de uma aplicação
   */
  async regenerateKeys(
    appId: string,
    otp: string
  ): Promise<RegenerateKeysResponse> {
    const response = await apiClient.post<RegenerateKeysResponse>(
      `/applications/${appId}/regenerate-keys`,
      { otp }
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Falha ao regenerar chaves');
    }

    return response.data;
  }

  /**
   * Atualiza as permissões do token de uma aplicação
   */
  async updatePermissions(
    appId: string,
    permissions: string[],
    otp: string
  ): Promise<void> {
    const response = await apiClient.patch<void>(
      `/applications/${appId}/permissions`,
      { permissions, otp }
    );

    if (!response.success) {
      throw new Error(response.message || 'Falha ao atualizar permissões');
    }
  }

  /**
   * Atualiza a configuração de webhook de uma aplicação
   */
  async updateWebhook(
    appId: string,
    webhookUrl: string,
    webhookEvents: string[],
    otp: string
  ): Promise<void> {
    const response = await apiClient.patch<void>(
      `/applications/${appId}/webhook`,
      {
        webhookUrl,
        webhookEvents,
        otp
      }
    );

    if (!response.success) {
      throw new Error(response.message || 'Falha ao atualizar webhook');
    }
  }

  /**
   * Atualiza a lista de IPs permitidos de uma aplicação
   */
  async updateWhitelist(
    appId: string,
    whitelistedIps: string[],
    otp: string
  ): Promise<void> {
    const response = await apiClient.patch<void>(
      `/applications/${appId}/whitelist`,
      {
        whitelistedIps,
        otp
      }
    );

    if (!response.success) {
      throw new Error(response.message || 'Falha ao atualizar lista de IPs');
    }
  }

  /**
   * Busca todas as aplicações do usuário
   */
  async fetchApplications(): Promise<Application[]> {
    const response = await apiClient.get<Application[]>('/applications');

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Falha ao buscar aplicações');
    }

    return response.data;
  }

  /**
   * Cria uma nova aplicação
   */
  async createApplication(data: {
    name: string;
    webhookUrl: string;
    webhookEvents: string[];
    tokenPermissions: string[];
  }): Promise<Application> {
    const response = await apiClient.post<Application>('/applications', data);

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Falha ao criar aplicação');
    }

    return response.data;
  }

  /**
   * Busca uma aplicação específica por ID
   */
  async getApplication(appId: string): Promise<Application> {
    const response = await apiClient.get<Application>(`/applications/${appId}`);

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Aplicação não encontrada');
    }

    return response.data;
  }

  /**
   * Ativa ou desativa uma aplicação
   */
  async toggleApplicationStatus(
    appId: string,
    isActive: boolean,
    otp: string
  ): Promise<void> {
    const response = await apiClient.patch<void>(
      `/applications/${appId}/status`,
      { isActive, otp }
    );

    if (!response.success) {
      throw new Error(
        response.message || 'Falha ao alterar status da aplicação'
      );
    }
  }

  /**
   * Deleta uma aplicação
   */
  async deleteApplication(appId: string, otp: string): Promise<void> {
    const response = await apiClient.delete<void>(
      `/applications/${appId}?otp=${otp}`
    );

    if (!response.success) {
      throw new Error(response.message || 'Falha ao deletar aplicação');
    }
  }
}

export const applicationService = new ApplicationService();
export type {
  RegenerateKeysRequest,
  RegenerateKeysResponse,
  UpdatePermissionsRequest,
  UpdateWebhookRequest,
  UpdateWhitelistRequest,
};