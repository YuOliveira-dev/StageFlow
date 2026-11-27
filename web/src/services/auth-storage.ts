const JWT_KEY = 'stageflow_access_token';
const REFRESH_TOKEN_KEY = 'stageflow_refresh_token';

/**
 * Armazenamento de tokens no navegador/PWA.
 * Access token em sessionStorage e refresh token em localStorage (ou HttpOnly cookie via BFF).
 */
export function saveAccessToken(token: string): void {
  sessionStorage.setItem(JWT_KEY, token);
}

export function getAccessToken(): string | null {
  return sessionStorage.getItem(JWT_KEY);
}

export function saveRefreshToken(token: string): void {
  localStorage.setItem(REFRESH_TOKEN_KEY, token);
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function clearAuthTokens(): void {
  sessionStorage.removeItem(JWT_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}
