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
  'search-console': '/agents/seo/search-console',
  'rank-tracking': '/agents/seo/rank-tracking',
  'site-audit': '/agents/seo/site-audit',
  keywords: '/agents/seo/keywords',
  'ai-visibility': '/agents/seo/ai-visibility',
  'domain-overview': '/agents/seo/domain-overview',
  backlinks: '/agents/seo/backlinks',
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

export const seoPages = [
  ['search-console', 'Search Console'],
  ['rank-tracking', 'Rank Tracking'],
  ['site-audit', 'Site Audit'],
  ['keywords', 'Keywords'],
  ['ai-visibility', 'AI Visibility'],
  ['domain-overview', 'Domain Overview'],
  ['backlinks', 'Backlinks'],
] as const;

/** Small headings in a dropdown, by the page they come before. */
export const menuHeadings: Partial<Record<string, string>> = { 'search-console': 'My Site', keywords: 'Research' };

/** Pages with a dropdown in the sidebar, and the pages under each. */
export const menus = { memory: memoryPages, seo: seoPages } as const;
export type MenuId = keyof typeof menus;
export const menuIds = Object.keys(menus) as MenuId[];
export const inMenu = (menu: MenuId, id: string) => id === menu || menus[menu].some(([page]) => page === id);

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
