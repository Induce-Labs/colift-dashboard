import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../app/api/contexo/logout/route';
import { seal } from '@/integrations/contexo/seal';

const jar = { get: vi.fn(), delete: vi.fn() };
vi.mock('next/headers', () => ({ cookies: async () => jar }));

const secret = 's'.repeat(32);
const env = {
  CONTEXO_AUTH_URL: 'https://id.test/api/auth-prototype',
  CONTEXO_API_URL: 'https://api.test/api/v1',
  CONTEXO_APP_URL: 'https://colift.test',
  CONTEXO_CLIENT_SECRET: 'client-secret',
  CONTEXO_SESSION_SECRET: secret,
};
const signOut = (origin = 'https://colift.test') => POST(new Request('https://colift.test/api/contexo/logout', { method: 'POST', headers: { origin } }));

describe('signing out', () => {
  beforeEach(() => {
    for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
    jar.get.mockReturnValue({ value: seal({ accessToken: 'access', refreshToken: 'refresh', expiresAt: 0 }, secret) });
    jar.delete.mockClear();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('revokes the refresh token from the server and deletes the cookie', async () => {
    const fetch = vi.fn(async (_url: string, _init: RequestInit) => new Response(null, { status: 200 }));
    vi.stubGlobal('fetch', fetch);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const response = await signOut();
    expect(response.status).toBe(204);
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe('https://id.test/api/auth-prototype/oauth2/revoke');
    expect(Object.fromEntries(init.body as URLSearchParams)).toEqual({ token: 'refresh', token_type_hint: 'refresh_token', client_id: 'colift', client_secret: 'client-secret' });
    expect(jar.delete).toHaveBeenCalledWith('colift-contexo');
    expect(warn).not.toHaveBeenCalled();
  });

  it.each([
    ['refuses', async () => new Response(null, { status: 500 })],
    ['cannot be reached', async () => { throw new Error('offline'); }],
  ])('still deletes the cookie when Contexo %s, and logs no token', async (_name, fetch) => {
    vi.stubGlobal('fetch', fetch);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect((await signOut()).status).toBe(204);
    expect(jar.delete).toHaveBeenCalledWith('colift-contexo');
    expect(warn.mock.calls.flat().join(' ')).not.toMatch(/refresh'|access|client-secret/);
    expect(warn).toHaveBeenCalledOnce();
  });

  it('does nothing for another site', async () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    expect((await signOut('https://evil.test')).status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
    expect(jar.delete).not.toHaveBeenCalled();
  });
});
