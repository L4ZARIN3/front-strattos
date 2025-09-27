import axios, { AxiosError, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../../features/auth/store/auth.store";
import { ApiGenericResponse422 } from "../types/api.types";

/**
 * Base URL da API
 */
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.teste.com";

/**
 * Tipos de erro possíveis de conexão
 */
export enum ConnectionErrorType {
  NETWORK_ERROR = "NETWORK_ERROR",
  TIMEOUT = "TIMEOUT",
  SERVER_UNAVAILABLE = "SERVER_UNAVAILABLE",
  UNKNOWN = "UNKNOWN",
}


type Response<T> = {
  status: boolean;
  data: T;
};

/**
 * Estrutura de resposta padrão para sucesso
 */
export interface ApiSuccessResponse<T = unknown> {
  status: true;
  flag?: string;
  message?: string;
  data: T; // Obrigatório em caso de sucesso
}

/**
 * Estrutura de resposta padrão para erro
 */
export interface ApiErrorResponse {
  status: false;
  message: string;
  flag?: string;
}

/**
 * União dos tipos de resposta - discriminated union baseada no campo 'status'
 */
export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * Classe de erro customizada
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string,
    public payload?: unknown, // Mudança para aceitar qualquer tipo
    public connectionErrorType?: ConnectionErrorType
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Limpa sessão global
 */
const clearSession = () => {
  useAuthStore.getState().logout();
  sessionStorage.clear();
  if (!window.location.pathname.includes("/login")) {
    window.location.href = "/login";
  }
};

/**
 * Instância do Axios com configurações base
 */
const apiInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 segundos de timeout
});

// Variáveis para gerenciamento de refresh
let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;
let failedQueue: Array<{ resolve: (value: string) => void; reject: (reason?: unknown) => void }> = [];

/** ========== Auth helpers ========== */
const getAccessToken = () => useAuthStore.getState().getAccessToken();
const getRefreshToken = () => useAuthStore.getState().getRefreshToken();
const isTokenExpired = () => useAuthStore.getState().isTokenExpired();

const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new ApiError("Refresh token não disponível");
  }

  try {
      const response = await apiInstance.post<ApiSuccessResponse<{
        access_token: string;
        refresh_token: string;
        expires_in: number;
      }>>("/auth/refresh-token", { refresh_token: refreshToken });

      const { access_token, refresh_token, expires_in } = response.data.data;
      useAuthStore.getState().setTokensFromData({
        access_token,
        refresh_token,
        token_type: "Bearer",
        expires_in,
      });
      return access_token;
    } catch (err) {
    console.error("[ApiClient] refreshAccessToken error", err);
    throw err;
  }
};

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

/** ========== Connection Error Helpers ========== */
const identifyConnectionErrorType = (error: AxiosError): ConnectionErrorType => {
  if (error.code === "ERR_NETWORK") return ConnectionErrorType.NETWORK_ERROR;
  if (error.code === "ECONNABORTED") return ConnectionErrorType.TIMEOUT;
  if (error.response && [500, 502, 503].includes(error.response.status)) {
    return ConnectionErrorType.SERVER_UNAVAILABLE;
  }
  return ConnectionErrorType.UNKNOWN;
};

const connectionErrorMessage = (type: ConnectionErrorType): string => {
  switch (type) {
    case ConnectionErrorType.NETWORK_ERROR:
      return "Sem conexão com o servidor. Verifique sua internet.";
    case ConnectionErrorType.TIMEOUT:
      return "A requisição demorou demais. Tente novamente.";
    case ConnectionErrorType.SERVER_UNAVAILABLE:
      return "Servidor temporariamente indisponível.";
    default:
      return "Erro de conexão. Tente novamente.";
  }
};

/** ========== Interceptor de Request (proativo para refresh se expirado) ========== */
apiInstance.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (config.url?.includes("/auth/")) {
    return config;
  }

  let token = getAccessToken();

  if (token && isTokenExpired()) {
    if (isRefreshing) {
      if (refreshPromise) {
        token = await refreshPromise;
      }
    } else {
      isRefreshing = true;
      refreshPromise = refreshAccessToken()
        .catch((err) => {
          clearSession();
          throw err;
        })
        .finally(() => {
          isRefreshing = false;
          refreshPromise = null;
        });
      token = await refreshPromise;
    }
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/** ========== Interceptor de Response (normalização, erros e refresh em 401) ========== */
apiInstance.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const data = response.data;

    // Melhoria: Lança erro se status === false, mesmo em status HTTP 200
    if (data.status === false) {
      throw new ApiError(
        data.message || "Requisição falhou",
        response.status,
        data.flag, // Agora tipado corretamente
        data
      );
    }

    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Handle 401 com retry
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/")
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return apiInstance(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;
      try {
        const newToken = await refreshAccessToken();
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }
        processQueue(null, newToken);
        return apiInstance(originalRequest);
      } catch (err) {
        processQueue(err);
        clearSession();
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    // Handle erros HTTP específicos (422, 400, etc.) - NÃO são erros de conexão
    if (error.response) {
      const { status, data } = error.response;
      
      // Erro 422 - Validação/Regras de negócio
      if (status === 422) {
        const validationData = data as ApiGenericResponse422;
        throw new ApiError(
          validationData?.message || "Erro de validação",
          status,
          undefined, // 422 não tem flag/code específico
          validationData
        );
      }
      
      // Outros erros HTTP (400, 403, 404, 500, etc.) - formato da sua API
      if (status >= 400) {
        const errorData = data as ApiResponse;
        throw new ApiError(
          errorData?.message || `Erro HTTP ${status}`,
          status,
          errorData?.flag,
          errorData
        );
      }
    }

    // Handle erros de conexão APENAS quando não há response
    const type = identifyConnectionErrorType(error);
    const msg = connectionErrorMessage(type);
    return Promise.reject(new ApiError(msg, error.response?.status, error.code, undefined, type));
  }
);

/**
 * Cliente API funcional, pronto para uso com TanStack Query.
 * Cada método retorna Promise<ApiResponse<T>> se bem-sucedido, ou lança ApiError.
 * Integração com TanStack Query: useQuery({ queryKey: [...], queryFn: () => apiClient.get('/endpoint') })
 */
export const apiClient = {
  get: async <T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    const response = await apiInstance.get<ApiResponse<T>>(endpoint, config);
    return response.data;
  },

  post: async <T = unknown>(endpoint: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    const response = await apiInstance.post<ApiResponse<T>>(endpoint, body, config);
    return response.data;
  },

  put: async <T = unknown>(endpoint: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    const response = await apiInstance.put<ApiResponse<T>>(endpoint, body, config);
    return response.data;
  },

  patch: async <T = unknown>(endpoint: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    const response = await apiInstance.patch<ApiResponse<T>>(endpoint, body, config);
    return response.data;
  },

  delete: async <T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    const response = await apiInstance.delete<ApiResponse<T>>(endpoint, config);
    return response.data;
  },
};