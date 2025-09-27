import { ApiError } from "./api.ts";

export interface SafeApiResult<T> {
  success: boolean;
  response?: T;
  error?: boolean;
  errorMessage?: string;
  httpCode?: number;
}

export async function safeApiCall<T>(fn: () => Promise<T>): Promise<SafeApiResult<T>> {
  try {
    const response = await fn();
    return { success: true, response: response};
  } catch (err: unknown) {
    if (err instanceof ApiError) {
      return { success: false, response: (err.payload as unknown) as T, error: true, errorMessage: err.message, httpCode: err.status };
    }
    return { success: false, error: true, errorMessage: err instanceof Error ? err.message : String(err) };
  }
}