// Sample figures; no live SEO provider is connected.
import type { SeoState } from '../types';

export const DEFAULT_SEO_STATE: SeoState = {
  activeProjectId: 'proj-default',
  projects: [
    { id: 'proj-default', name: 'Default', domain: 'colift.ai', country: 'United States', engine: 'Google', crawlCadence: 'Weekly' },
  ],
  bannerDismissed: false,
  expandedStep: 'keywords',
  completedSteps: [],
  skippedSteps: [],
  teammates: [],
  gscConnected: true,
  gscRange: '28d',
  seedKeyword: '',
  analyzedDomain: 'colift.ai',
  lastCrawl: 'Today, 09:14',
  keywordIdeas: [
    { keyword: 'gtm automation platform', volume: 5400, kd: 42, cpc: '$8.40', intent: 'Commercial', trend: [28, 34, 41, 46, 52, 61] },
    { keyword: 'landing page optimization tool', volume: 8100, kd: 56, cpc: '$11.20', intent: 'Commercial', trend: [44, 48, 46, 53, 59, 64] },
    { keyword: 'icp buyer intent signals', volume: 2900, kd: 27, cpc: '$6.90', intent: 'Informational', trend: [18, 22, 29, 36, 48, 66] },
    { keyword: 'b2b outbound workflow software', volume: 4200, kd: 49, cpc: '$12.10', intent: 'Transactional', trend: [31, 35, 38, 42, 47, 55] },
    { keyword: 'ai seo audit checklist', volume: 3600, kd: 24, cpc: '$4.20', intent: 'Informational', trend: [24, 30, 39, 51, 63, 74] },
    { keyword: 'saas conversion rate benchmarks', volume: 6700, kd: 38, cpc: '$5.60', intent: 'Informational', trend: [42, 45, 49, 50, 56, 60] },
    { keyword: 'how to track ai visibility in chatgpt', volume: 1900, kd: 19, cpc: '$3.80', intent: 'Informational', trend: [12, 18, 28, 44, 61, 82] },
  ],
  trackedKeywords: [
    { id: 'rk-1', keyword: 'gtm workspace software', position: 4, delta: 3, best: 3, volume: 4800, url: '/', device: 'Desktop', serp: 'AI Overview' },
    { id: 'rk-2', keyword: 'landing page conversion audit', position: 7, delta: 2, best: 6, volume: 3200, url: '/features/experiments', device: 'Desktop', serp: 'Sitelinks' },
    { id: 'rk-3', keyword: 'icp intent signals platform', position: 5, delta: 5, best: 5, volume: 2900, url: '/memory', device: 'Desktop', serp: 'AI Overview' },
    { id: 'rk-4', keyword: 'outbound campaign planner', position: 11, delta: -1, best: 9, volume: 2100, url: '/agents/outbound', device: 'Mobile', serp: 'People Also Ask' },
    { id: 'rk-5', keyword: 'ai marketing growth dashboard', position: 6, delta: 4, best: 6, volume: 3900, url: '/', device: 'Desktop', serp: 'AI Overview' },
  ],
  auditIssues: [
    { id: 'aud-1', severity: 'Error', title: 'Broken internal links returning HTTP 404', pages: 3, category: 'Indexability', fix: 'Update legacy /pricing-v1 and /blog/old-case-study links to their current canonical URLs.', resolved: false },
    { id: 'aud-2', severity: 'Error', title: 'Duplicate canonical tags on pagination routes', pages: 4, category: 'Indexability', fix: 'Emit a single self-referencing rel="canonical" per paginated archive URL.', resolved: false },
    { id: 'aud-3', severity: 'Warning', title: 'Missing meta descriptions on feature pages', pages: 6, category: 'On-Page', fix: 'Write concise 140–155 character descriptions summarizing value propositions and primary keywords.', resolved: false },
    { id: 'aud-4', severity: 'Warning', title: 'Hero image exceeds 2.5s LCP threshold on mobile', pages: 2, category: 'Performance', fix: 'Preload hero asset, serve AVIF/WebP, and add explicit width/height attributes.', resolved: false },
    { id: 'aud-5', severity: 'Notice', title: 'Images missing descriptive alt text', pages: 9, category: 'Accessibility', fix: 'Add meaningful alt descriptions to product diagrams and customer screenshots.', resolved: false },
    { id: 'aud-6', severity: 'Passed', title: 'XML sitemap & robots.txt valid and crawlable', pages: 48, category: 'Technical', fix: 'All priority landing pages are discoverable and return HTTP 200.', resolved: true },
  ],
  aiPrompts: [
    { id: 'ai-1', prompt: 'Best all-in-one GTM platform for lean B2B SaaS teams', chatgpt: 'Cited #2', claude: 'Cited #1', perplexity: 'Cited #2', googleAi: 'Mentioned' },
    { id: 'ai-2', prompt: 'Tools that combine outbound signals with landing page optimization', chatgpt: 'Cited #1', claude: 'Cited #1', perplexity: 'Cited #1', googleAi: 'Cited #2' },
    { id: 'ai-3', prompt: 'How to unify customer memory across marketing and SEO agents', chatgpt: 'Cited #3', claude: 'Cited #2', perplexity: 'Mentioned', googleAi: 'Not cited' },
    { id: 'ai-4', prompt: 'Alternatives to juggling separate SEO, outbound, and CRO tools', chatgpt: 'Mentioned', claude: 'Cited #2', perplexity: 'Cited #3', googleAi: 'Mentioned' },
  ],
  backlinks: [
    { id: 'bl-1', sourceDomain: 'saastr.com', sourcePage: '/2026-gtm-stack-benchmarks', dr: 82, anchor: 'all-in-one GTM workspace', target: '/', type: 'DoFollow', status: 'Active', firstSeen: 'Dec 18' },
    { id: 'bl-2', sourceDomain: 'lennysnewsletter.com', sourcePage: '/p/ai-native-growth-teams', dr: 86, anchor: 'coLift Memory layer', target: '/memory', type: 'DoFollow', status: 'New', firstSeen: 'Dec 24' },
    { id: 'bl-3', sourceDomain: 'producthunt.com', sourcePage: '/posts/colift', dr: 91, anchor: 'coLift Dashboard', target: '/', type: 'NoFollow', status: 'Active', firstSeen: 'Nov 29' },
    { id: 'bl-4', sourceDomain: 'growthunhinged.com', sourcePage: '/signal-based-outbound-guide', dr: 74, anchor: 'ICP intent signals', target: '/agents/outbound', type: 'DoFollow', status: 'New', firstSeen: 'Dec 21' },
    { id: 'bl-5', sourceDomain: 'indiehackers.com', sourcePage: '/post/landing-page-experiments', dr: 79, anchor: 'experimental board workflow', target: '/features/experiments', type: 'DoFollow', status: 'Active', firstSeen: 'Dec 09' },
    { id: 'bl-6', sourceDomain: 'g2.com', sourcePage: '/products/colift/reviews', dr: 90, anchor: 'coLift reviews', target: '/', type: 'NoFollow', status: 'Active', firstSeen: 'Dec 02' },
  ],
};

// Trusted SVG paths.
export const SEO_ICONS: Record<string, string> = {
  dashboard: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
  'search-console': '<path d="M13.2 8.2a5.2 5.2 0 1 1-1.5-3.7"/><path d="M8.5 8h4.8"/>',
  'rank-tracking': '<path d="M2.5 11.5 6 8l2.5 2.5L13.5 5"/><path d="M10 5h3.5v3.5"/>',
  'site-audit': '<rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/>',
  keywords: '<circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  'ai-visibility': '<path d="M8 2.2 9.4 5.8 13 7.2 9.4 8.6 8 12.2 6.6 8.6 3 7.2 6.6 5.8Z"/><path d="M12.5 11.5v2M11.5 12.5h2"/>',
  'domain-overview': '<circle cx="8" cy="8" r="5.5"/><path d="M2.5 8h11M8 2.5a8 8 0 0 1 0 11M8 2.5a8 8 0 0 0 0 11"/>',
  backlinks: '<path d="M6.4 9.6 9.6 6.4"/><path d="M4.8 11.2a2.2 2.2 0 0 1 0-3.1l1.4-1.4a2.2 2.2 0 0 1 3.1 0"/><path d="M11.2 4.8a2.2 2.2 0 0 1 0 3.1L9.8 9.3a2.2 2.2 0 0 1-3.1 0"/>',
  settings: '<circle cx="8" cy="8" r="2.2"/><path d="M8 2.2v1.6M8 12.2v1.6M2.2 8h1.6M12.2 8h1.6M3.9 3.9l1.1 1.1M11 11l1.1 1.1M12.1 3.9 11 5M5 11l-1.1 1.1"/>',
  bulb: '<path d="M6 12.5h4M6.5 14h3M8 2.2a4 4 0 0 0-2.2 7.3c.5.4.7 1 .7 1.5h3c0-.5.2-1.1.7-1.5A4 4 0 0 0 8 2.2Z"/>',
  terminal: '<rect x="2.5" y="3" width="11" height="10" rx="1.8"/><path d="m5 6.5 2 1.8L5 10M8.5 10H11"/>',
  users: '<circle cx="6" cy="6" r="2"/><path d="M2.5 12.8a3.5 3.5 0 0 1 7 0"/><circle cx="11.2" cy="6.6" r="1.5"/><path d="M10.5 10.2a2.8 2.8 0 0 1 3 2.6"/>',
  projects: '<path d="M2.5 4.8A1.3 1.3 0 0 1 3.8 3.5h2.5l1.2 1.3h4.7a1.3 1.3 0 0 1 1.3 1.3v5.6a1.3 1.3 0 0 1-1.3 1.3H3.8a1.3 1.3 0 0 1-1.3-1.3Z"/><path d="M8 7.5v3M6.5 9h3"/>',
  check: '<path d="m3.5 8.2 3 3 6-6.2"/>',
  chevron: '<path d="m4.5 6.2 3.5 3.6 3.5-3.6"/>',
  gpt: '<circle cx="8" cy="8" r="5.2"/><path d="M8 4.2v7.6M4.7 6.1l6.6 3.8M11.3 6.1 4.7 9.9"/>',
  claude: '<path d="M8 2.2v11.6M2.2 8h11.6M3.9 3.9l8.2 8.2M12.1 3.9l-8.2 8.2"/>',
};
