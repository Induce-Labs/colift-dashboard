import { cookies } from 'next/headers';
import { contexoConfig, type ContexoConfig } from './config';
import { contexoClient, ContexoError, type ContexoClient } from './client';
import { refreshTokens, type Tokens } from './oauth';
import { seal, unseal } from './seal';

export const SESSION_COOKIE = 'colift-contexo';
export const LOGIN_COOKIE = 'colift-contexo-login';

export const cookieOptions = (config: ContexoConfig, maxAge: number) =>
  ({ httpOnly: true, secure: config.appUrl.startsWith('https:'), sameSite: 'lax', path: '/', maxAge }) as const;

export const SESSION_SECONDS = 30 * 24 * 60 * 60;

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/**
 * Runs a route as the signed-in person. It refuses cross-site writes and anyone without a session,
 * and it renews the access token before it runs out.
 */
export async function asUser(request: Request, run: (contexo: ContexoClient) => Promise<unknown>): Promise<Response> {
  const config = contexoConfig();
  if (!config) return json({ error: 'Contexo is not configured.' }, 404);
  if (request.method !== 'GET' && request.headers.get('origin') !== new URL(config.appUrl).origin) return json({ error: 'Cross-site request refused.' }, 403);

  const jar = await cookies();
  const sealed = jar.get(SESSION_COOKIE)?.value;
  let tokens = sealed ? unseal<Tokens>(sealed, config.sessionSecret) : null;
  if (!tokens) return json({ error: 'Sign in to continue.' }, 401);
  if (tokens.expiresAt - Date.now() < 60_000) {
    try {
      tokens = await refreshTokens(config, tokens.refreshToken);
    } catch {
      jar.delete(SESSION_COOKIE);
      return json({ error: 'Your session ended. Sign in again.' }, 401);
    }
    jar.set(SESSION_COOKIE, seal(tokens, config.sessionSecret), cookieOptions(config, SESSION_SECONDS));
  }

  try {
    return json((await run(contexoClient(config.apiUrl, tokens.accessToken))) ?? { ok: true });
  } catch (error) {
    if (error instanceof ContexoError) return json({ error: error.message }, error.status);
    return json({ error: 'Contexo could not be reached.' }, 502);
  }
}

/** The request's JSON, or an empty object when it has none. */
export const body = async (request: Request) => ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
export const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
