import { apiClient } from './api';

export interface UpdateEmailRequest {
  newEmail: string;
  currentPassword: string;
  otp: string;
}

export interface UpdateEmailResponse {
  status: boolean;
  message: string;
  flag?: string;
  data?: {
    session: string;
  };
}

export interface ConfirmEmailUpdateRequest {
  code: string;
  session: string;
}

export interface ConfirmEmailUpdateResponse {
  status: boolean;
  message: string;
}

export interface GetProfileDataResponse {
  status: boolean;
  message: string;
  data: {
    user: {
      name: string;
      email: string;
      email_verified_at: string;
      password: string;
      otp_setup: number;
      created_at: string;
      updated_at: string;
    };
    phone: {
      phone_number: string;
      type: string;
      phone_verified_at: string;
      created_at: string;
      updated_at: string;
    };
    profile: {
      id: number;
      user_id: number;
      company_name: string | null;
      type: string;
      document_number: string;
      birthdate: string;
      profile_verified_at: string | null;
      deleted_at: string | null;
      created_at: string;
      updated_at: string;
    };
  };
}

export interface GetUserDataResponse {
  status: boolean;
  message: string;
  data: {
    user: {
      name: string;
      email: string;
      email_verified_at: string;
      password: string;
      otp_setup: number;
      created_at: string;
      updated_at: string;
    };
  };
}

export const profileService = {
  /**
   * Inicia o processo de atualização de email (primeira etapa)
   * @param data Dados para atualização de email
   */
  updateEmail: async (data: UpdateEmailRequest): Promise<UpdateEmailResponse> => {
    try {
      const response = await apiClient.post('/user/profile/update-email', data);
      return response as UpdateEmailResponse;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Confirma a atualização de email com o código recebido (segunda etapa)
   * @param data Dados para confirmação da atualização de email
   */
  confirmEmailUpdate: async (data: ConfirmEmailUpdateRequest): Promise<ConfirmEmailUpdateResponse> => {
    try {
      const response = await apiClient.post('/user/profile/confirm-email-update-code', data);
      return response as ConfirmEmailUpdateResponse;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtém os dados do usuário logado
   */
  getUserData: async (): Promise<GetUserDataResponse> => {
    try {
      const response = await apiClient.get('/user/get-user');
      return response as GetUserDataResponse;
    } catch (error) {
      throw error;
    }
  },

  getProfileData: async (): Promise<GetUserDataResponse> => {
    try {
      const response = await apiClient.get('/user/get-profile');
      return response as GetProfileDataResponse;
    } catch (error) {
      throw error;
    }
  },
};