import type { ApiErrorResponse, ApiResponse } from '@shared/types/domain';
import { getAccessToken } from './auth-storage';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit & { idempotencyKey?: string } = {}
): Promise<ApiResponse<T>> {
  const token = getAccessToken();
  const headers = new Headers(options.headers || {});

  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (options.idempotencyKey) {
    headers.set('X-Idempotency-Key', options.idempotencyKey);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const body = await response.json();

  if (!response.ok) {
    const errorBody = body as ApiErrorResponse;
    throw new Error(errorBody.error?.message || `Erro ${response.status} na API`);
  }

  return body as ApiResponse<T>;
}
