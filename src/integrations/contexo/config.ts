/** Server settings for Contexo. Never import this from a client component. */
export interface ContexoConfig {
  authUrl: string;
  apiUrl: string;
  appUrl: string;
  clientId: string;
  clientSecret: string;
  sessionSecret: string;
}

const trim = (value: string) => value.replace(/\/+$/, '');

/** Null until every setting is present, so the dashboard keeps its sample data. */
export function contexoConfig(env: Record<string, string | undefined> = process.env): ContexoConfig | null {
  const { CONTEXO_AUTH_URL, CONTEXO_API_URL, CONTEXO_APP_URL, CONTEXO_CLIENT_ID, CONTEXO_CLIENT_SECRET, CONTEXO_SESSION_SECRET } = env;
  if (!CONTEXO_AUTH_URL || !CONTEXO_API_URL || !CONTEXO_APP_URL || !CONTEXO_CLIENT_SECRET || !CONTEXO_SESSION_SECRET || CONTEXO_SESSION_SECRET.length < 32) return null;
  return {
    authUrl: trim(CONTEXO_AUTH_URL),
    apiUrl: trim(CONTEXO_API_URL),
    appUrl: trim(CONTEXO_APP_URL),
    clientId: CONTEXO_CLIENT_ID || 'colift',
    clientSecret: CONTEXO_CLIENT_SECRET,
    sessionSecret: CONTEXO_SESSION_SECRET,
  };
}
