import { cookies } from 'next/headers';
import { contexoConfig } from '@/integrations/contexo/config';
import { authorizationUrl, random } from '@/integrations/contexo/oauth';
import { cookieOptions, LOGIN_COOKIE } from '@/integrations/contexo/route';
import { seal } from '@/integrations/contexo/seal';

export async function GET() {
  const config = contexoConfig();
  if (!config) return new Response(null, { status: 404 });
  const login = { state: random(), verifier: random() };
  (await cookies()).set(LOGIN_COOKIE, seal(login, config.sessionSecret), cookieOptions(config, 600));
  return Response.redirect(authorizationUrl(config, login.state, login.verifier), 302);
}
