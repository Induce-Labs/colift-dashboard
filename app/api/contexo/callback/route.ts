import { cookies } from 'next/headers';
import { contexoClient } from '@/integrations/contexo/client';
import { contexoConfig } from '@/integrations/contexo/config';
import { exchangeCode } from '@/integrations/contexo/oauth';
import { cookieOptions, LOGIN_COOKIE, SESSION_COOKIE, SESSION_SECONDS } from '@/integrations/contexo/route';
import { seal, unseal } from '@/integrations/contexo/seal';

export async function GET(request: Request) {
  const config = contexoConfig();
  if (!config) return new Response(null, { status: 404 });
  const back = (result: string) => Response.redirect(`${config.appUrl}/memory/added-items?contexo=${result}`, 302);

  const jar = await cookies();
  const login = unseal<{ state: string; verifier: string }>(jar.get(LOGIN_COOKIE)?.value ?? '', config.sessionSecret);
  jar.delete(LOGIN_COOKIE);
  const params = new URL(request.url).searchParams;
  const code = params.get('code');
  if (!login || !code || params.get('state') !== login.state) return back('failed');

  try {
    const tokens = await exchangeCode(config, code, login.verifier);
    // Creates the account's record on first sign-in, and proves the token is accepted.
    await contexoClient(config.apiUrl, tokens.accessToken).me();
    jar.set(SESSION_COOKIE, seal(tokens, config.sessionSecret), cookieOptions(config, SESSION_SECONDS));
  } catch {
    return back('failed');
  }
  return back('connected');
}
