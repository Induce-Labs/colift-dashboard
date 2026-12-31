/** Old hash links (/#seo) and their new addresses, so bookmarks keep working. */
export const hashRoutes: Record<string, string> = {
  overview: '/',
  memory: '/memory',
  'company-knowledge': '/memory/company-knowledge',
  contexto: '/memory/added-items',
  collections: '/memory/collections',
  brain: '/memory/brain',
  connectors: '/memory/connectors',
  'memory-mcp': '/memory/mcp',
  'to-do': '/todo',
  calendar: '/calendar',
  tasks: '/tasks',
  'experimental-board': '/experimental-board',
  'sketch-board': '/sketchboard',
  socials: '/agents/socials',
  outcome: '/agents/outcome',
  outbound: '/agents/outbound',
  seo: '/agents/seo',
  code: '/agents/code',
  ads: '/agents/ads',
  analytics: '/analytics',
};

export const memoryPages = [
  ['company-knowledge', 'Company Knowledge'],
  ['contexto', 'Added Items'],
  ['collections', 'Collections'],
  ['brain', 'Brain'],
  ['connectors', 'Connectors'],
  ['memory-mcp', 'Memory MCP'],
] as const;

export const agentPages = [
  ['socials', 'Socials'],
  ['outcome', 'Outcome'],
  ['outbound', 'Outbound'],
  ['seo', 'SEO'],
  ['code', 'Code'],
  ['ads', 'Ads'],
] as const;

export const workspacePages = [
  ['to-do', 'To-Do'],
  ['calendar', 'Calendar'],
  ['tasks', 'Tasks'],
  ['experimental-board', 'Experimental Board'],
  ['sketch-board', 'Sketch Board'],
] as const;

export function routeId(pathname: string): string {
  return Object.keys(hashRoutes).find((id) => hashRoutes[id] === pathname) ?? 'overview';
}
