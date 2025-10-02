import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "../../features/auth/store/auth.store";
import { ApiErrorType, ApiGenericResponse422 } from "../types/api.types";

/** Base URL da API */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.teste.com";

/** Tipos de erro de conexão */
export enum ConnectionErrorType {
  NETWORK_ERROR = "NETWORK_ERROR",
  TIMEOUT = "TIMEOUT",
  SERVER_UNAVAILABLE = "SERVER_UNAVAILABLE",
  UNKNOWN = "UNKNOWN",
}

/** Classe de erro da API */
export class ApiError<TPayload = unknown> extends Error {
  constructor(
    message: string,
    public code?: number,
    public type: ApiErrorType = ApiErrorType.ERROR,
    public status?: boolean,
    public payload?: TPayload,
    public connectionErrorType?: ConnectionErrorType
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Limpa sessão global */
const clearSession = () => {
  useAuthStore.getState().logout();
  sessionStorage.clear();
  if (!window.location.pathname.includes("/login")) {
    window.location.href = "/login";
  }
};

/** Instância Axios */
const apiInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 30000,
});

// Controle de refresh token
let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;
let failedQueue: Array<{
  resolve: (value: string) => void;
  reject: (reason?: unknown) => void;
}> = [];

/** Helpers Auth */
const getAccessToken = () => useAuthStore.getState().getAccessToken();
const getRefreshToken = () => useAuthStore.getState().getRefreshToken();
const isTokenExpired = () => useAuthStore.getState().isTokenExpired();

const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new ApiError("Refresh token não disponível");

  const response = await apiInstance.post<{
    access_token: string;
    refresh_token: string;
    expires_in: number;
    token_type: string;
  }>("/auth/refresh-token", { refresh_token: refreshToken }, { authenticated: false });

  const { access_token, refresh_token, expires_in } = response.data;
  useAuthStore.getState().setTokensFromData({
    access_token,
    refresh_token,
    token_type: "Bearer",
    expires_in,
  });

  return access_token;
};

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token!);
  });
  failedQueue = [];
};

/** Identifica tipo de erro de conexão */
const identifyConnectionErrorType = (error: AxiosError): ConnectionErrorType => {
  if (error.code === "ERR_NETWORK") return ConnectionErrorType.NETWORK_ERROR;
  if (error.code === "ECONNABORTED") return ConnectionErrorType.TIMEOUT;
  if (error.response && [500, 502, 503].includes(error.response.status))
    return ConnectionErrorType.SERVER_UNAVAILABLE;
  return ConnectionErrorType.UNKNOWN;
};

/** Mensagens amigáveis */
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

/** Interceptor de request */
apiInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig & { authenticated?: boolean }) => {
    const isAuthenticated = config.authenticated !== false;
    if (!isAuthenticated) return config;

    let token = getAccessToken();
    
    // Verifica se o token está expirado e precisa ser renovado
    if (isTokenExpired()) {
      if (isRefreshing) {
        // Se já está renovando, aguarda a conclusão
        if (refreshPromise) token = await refreshPromise;
      } else {
        // Inicia o processo de renovação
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

    if (!token)
      throw new ApiError("Token de acesso não disponível para rota autenticada");

    // Garante que o objeto headers exista e injeta o token
    config.headers = config.headers || {};
    (config.headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    return config;
  }
);

/** Interceptor de response (HTTP status code based) */
apiInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean, authenticated?: boolean };

    if (error.response) {
      const { status, data } = error.response;

      // 401 → refresh token
      if (status === 401 && !originalRequest._retry && originalRequest.authenticated !== false) {
        originalRequest._retry = true;

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers = originalRequest.headers || {};
              (originalRequest.headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
              return apiInstance(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        isRefreshing = true;
        refreshPromise = refreshAccessToken().finally(() => {
          isRefreshing = false;
          refreshPromise = null;
        });
        try {
          const newToken = await refreshPromise;
          originalRequest.headers = originalRequest.headers || {};
          (originalRequest.headers as Record<string, string>)["Authorization"] = `Bearer ${newToken}`;
          processQueue(null, newToken);
          return apiInstance(originalRequest);
        } catch (err) {
          processQueue(err as unknown);
          clearSession();
          return Promise.reject(err);
        }
      }


      if ((status < 500 && status >= 400) && status !== 422 && status !== 429) {
        throw new ApiError<unknown>(
          "Erro de requisição",
          status,
          ApiErrorType.FAILURE,
          false,
          data
        );
      }

      if (status === 422) {
        throw new ApiError<ApiGenericResponse422<undefined>>(
          "Erro de validação",
          status,
          ApiErrorType.FAILURE,
          false,
          data as ApiGenericResponse422<undefined>
        );
      }

      if (status === 429) {
        throw new ApiError<unknown>(
          "Muitas requisições",
          status,
          ApiErrorType.FAILURE,
          false,
          data
        );
      }

      if (status >= 500 && status < 600) {
        throw new ApiError<unknown>(
          "Erro no servidor",
          status,
          ApiErrorType.FAILURE,
          false,
          data
        );
      }
    }

    // Erros de conexão
    const type = identifyConnectionErrorType(error);
    const msg = connectionErrorMessage(type);

    return Promise.reject(new ApiError(msg, error.response?.status, ApiErrorType.CONNECTION, false, undefined, type));
  }
);

/** API Client baseado em HTTP status */
export const apiClient = {
  get: async <T>(endpoint: string, config?: AxiosRequestConfig & { authenticated?: boolean }): Promise<T> => {
    const response = await apiInstance.get<T>(endpoint, config);
    return response.data;
  },

  post: async <T>(endpoint: string, body?: unknown, config?: AxiosRequestConfig & { authenticated?: boolean }): Promise<T> => {
    const response = await apiInstance.post<T>(endpoint, body, config);
    return response.data;
  },

  put: async <T>(endpoint: string, body?: unknown, config?: AxiosRequestConfig & { authenticated?: boolean }): Promise<T> => {
    const response = await apiInstance.put<T>(endpoint, body, config);
    return response.data;
  },

  patch: async <T>(endpoint: string, body?: unknown, config?: AxiosRequestConfig & { authenticated?: boolean }): Promise<T> => {
    const response = await apiInstance.patch<T>(endpoint, body, config);
    return response.data;
  },

  delete: async <T>(endpoint: string, config?: AxiosRequestConfig & { authenticated?: boolean }): Promise<T> => {
    const response = await apiInstance.delete<T>(endpoint, config);
    return response.data;
  },
};

export function isApiGenericResponse422<T>(
  payload: unknown
): payload is ApiGenericResponse422<T> {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'flag' in payload &&
    (payload as any).flag === 'VALIDATION_ERROR' &&
    'errors' in payload &&
    typeof (payload as any).errors === 'object'
  )
}