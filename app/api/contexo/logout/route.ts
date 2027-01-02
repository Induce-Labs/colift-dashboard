import { cookies } from 'next/headers';
import { contexoConfig } from '@/integrations/contexo/config';
import { SESSION_COOKIE } from '@/integrations/contexo/route';

export async function POST(request: Request) {
  const config = contexoConfig();
  if (!config || request.headers.get('origin') !== new URL(config.appUrl).origin) return new Response(null, { status: 403 });
  (await cookies()).delete(SESSION_COOKIE);
  return new Response(null, { status: 204 });
}
