import { describe, expect, it, vi } from 'vitest';
import { contexoClient } from '@/integrations/contexo/client';
import { contexoConfig } from '@/integrations/contexo/config';
import { authorizationUrl } from '@/integrations/contexo/oauth';
import { seal, unseal } from '@/integrations/contexo/seal';

const env = {
  CONTEXO_AUTH_URL: 'https://id.test/api/auth-prototype/',
  CONTEXO_API_URL: 'https://api.test/api/v1',
  CONTEXO_APP_URL: 'https://colift.test',
  CONTEXO_CLIENT_SECRET: 'client-secret',
  CONTEXO_SESSION_SECRET: 's'.repeat(32),
};

describe('contexo integration', () => {
  it('stays off until fully configured', () => {
    expect(contexoConfig({})).toBeNull();
    expect(contexoConfig({ ...env, CONTEXO_SESSION_SECRET: 'short' })).toBeNull();
    expect(contexoConfig(env)?.clientId).toBe('colift');
  });

  it('keeps the cookie unreadable and tamper-proof', () => {
    const sealed = seal({ accessToken: 'token' }, env.CONTEXO_SESSION_SECRET);
    expect(sealed).not.toContain('token');
    expect(unseal(sealed, env.CONTEXO_SESSION_SECRET)).toEqual({ accessToken: 'token' });
    expect(unseal(`${sealed.slice(0, -2)}xx`, env.CONTEXO_SESSION_SECRET)).toBeNull();
    expect(unseal(sealed, 'x'.repeat(32))).toBeNull();
  });

  it('asks for the API with PKCE and never sends the secret through the browser', () => {
    const url = new URL(authorizationUrl(contexoConfig(env)!, 'state', 'verifier'));
    expect(url.searchParams.get('resource')).toBe(env.CONTEXO_API_URL);
    expect(url.searchParams.get('code_challenge_method')).toBe('S256');
    expect(url.toString()).not.toContain('client-secret');
    expect(url.toString()).not.toContain('verifier');
  });

  it('saves into General, creating it once, when no Collection is chosen', async () => {
    const calls: string[] = [];
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      const call = `${init.method} ${url.replace(env.CONTEXO_API_URL, '')}`;
      calls.push(call);
      if (call === 'GET /spaces') return Response.json({ items: [] });
      if (call === 'POST /spaces') return Response.json({ id: 'general' });
      if (call === 'POST /items') return Response.json({ id: 'item' });
      return new Response(null, { status: 204 });
    });
    const saved = await contexoClient(env.CONTEXO_API_URL, 'token').save({ title: 'Note' });
    expect(saved.collectionId).toBe('general');
    expect(calls).toEqual(['GET /spaces', 'POST /spaces', 'POST /items', 'POST /spaces/general/items']);
    vi.unstubAllGlobals();
  });
});
