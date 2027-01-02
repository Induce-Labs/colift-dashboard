import { createHash, randomBytes } from 'node:crypto';
import type { ContexoConfig } from './config';

export interface Tokens {
  accessToken: string;
  refreshToken: string;
  /** Milliseconds since 1970. */
  expiresAt: number;
}

export const random = () => randomBytes(32).toString('base64url');
export const redirectUri = (config: ContexoConfig) => `${config.appUrl}/api/contexo/callback`;

export function authorizationUrl(config: ContexoConfig, state: string, verifier: string): string {
  const url = new URL(`${config.authUrl}/oauth2/authorize`);
  url.search = new URLSearchParams({
    response_type: 'code',
    client_id: config.clientId,
    redirect_uri: redirectUri(config),
    scope: 'openid profile email offline_access',
    resource: config.apiUrl,
    state,
    code_challenge: createHash('sha256').update(verifier).digest('base64url'),
    code_challenge_method: 'S256',
  }).toString();
  return url.toString();
}

async function token(config: ContexoConfig, grant: Record<string, string>, previous?: string): Promise<Tokens> {
  const response = await fetch(`${config.authUrl}/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ ...grant, client_id: config.clientId, client_secret: config.clientSecret, resource: config.apiUrl }),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Token request refused (${response.status}).`);
  const body = (await response.json()) as { access_token?: string; refresh_token?: string; expires_in?: number };
  const refreshToken = body.refresh_token ?? previous;
  if (!body.access_token || !refreshToken) throw new Error('Token response is incomplete.');
  return { accessToken: body.access_token, refreshToken, expiresAt: Date.now() + (body.expires_in ?? 3600) * 1000 };
}

export const exchangeCode = (config: ContexoConfig, code: string, verifier: string) =>
  token(config, { grant_type: 'authorization_code', code, code_verifier: verifier, redirect_uri: redirectUri(config) });

/**
 * Ends a session at Contexo. False when Contexo did not confirm it. Access tokens already issued
 * cannot be withdrawn; they run out on their own.
 */
export async function revokeRefreshToken(config: ContexoConfig, refreshToken: string): Promise<boolean> {
  try {
    const response = await fetch(`${config.authUrl}/oauth2/revoke`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ token: refreshToken, token_type_hint: 'refresh_token', client_id: config.clientId, client_secret: config.clientSecret }),
      cache: 'no-store',
      // Signing out must not hang on an unreachable server.
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

// A refresh token works once, so requests that expire together must share one refresh.
const refreshing = new Map<string, Promise<Tokens>>();

export function refreshTokens(config: ContexoConfig, refreshToken: string): Promise<Tokens> {
  let pending = refreshing.get(refreshToken);
  if (!pending) {
    pending = token(config, { grant_type: 'refresh_token', refresh_token: refreshToken }, refreshToken)
      .finally(() => setTimeout(() => refreshing.delete(refreshToken), 10_000).unref?.());
    refreshing.set(refreshToken, pending);
  }
  return pending;
}
