import { cookies } from 'next/headers';
import { contexoConfig } from '@/integrations/contexo/config';
import { revokeRefreshToken, type Tokens } from '@/integrations/contexo/oauth';
import { SESSION_COOKIE } from '@/integrations/contexo/route';
import { unseal } from '@/integrations/contexo/seal';

export async function POST(request: Request) {
  const config = contexoConfig();
  if (!config || request.headers.get('origin') !== new URL(config.appUrl).origin) return new Response(null, { status: 403 });
  const jar = await cookies();
  const tokens = unseal<Tokens>(jar.get(SESSION_COOKIE)?.value ?? '', config.sessionSecret);
  const revoked = tokens ? await revokeRefreshToken(config, tokens.refreshToken) : true;
  // No token in the message: only that it could not be withdrawn.
  if (!revoked) console.warn('Contexo did not confirm that the refresh token was revoked.');
  // The browser is signed out whatever Contexo answered.
  jar.delete(SESSION_COOKIE);
  return new Response(null, { status: 204 });
}
