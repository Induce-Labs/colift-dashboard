// Built-in catalogue and sample content; no live plugins are called.

export const EXP_OUTPUT_TYPES: string[] = [
  'Content Draft',
  'LinkedIn Post',
  'YouTube Script',
  'Blog Post',
  'Email Sequence',
  'GTM Strategy',
  'Growth Experiment',
  'Research Report',
  'Competitor Analysis',
  'Keyword Table',
  'Campaign Strategy',
  'Charts & Analytics',
  'Action Plan',
  'Custom Output',
];

export const EXP_SOCIAL_PLATFORMS: Record<string, { color: string; metrics: string; defaultUrl: string; hook: string }> = {
  YouTube: { color: '#ef4444', metrics: '142K views · 6.2K likes · 4.8% ER', defaultUrl: 'https://youtube.com/watch?v=saas-growth-teardown', hook: '“We cut onboarding time from 14 minutes to 42 seconds by replacing forms with a live sandbox.”' },
  LinkedIn: { color: '#0a66c2', metrics: '48.2K impressions · 912 likes · 5.4% ER', defaultUrl: 'https://linkedin.com/posts/gtm-playbook', hook: '“Stop pitching features in cold DMs. Trigger outreach off the exact workflow friction they already posted about.”' },
  Instagram: { color: '#e1306c', metrics: '63.4K plays · 4.1K saves · 6.8% ER', defaultUrl: 'https://instagram.com/p/visual-hook-carousel', hook: '“3-slide visual teardown showing why clean above-the-fold proof converts 2.1× better.”' },
  X: { color: '#18181b', metrics: '89.1K views · 1.4K bookmarks · 3.9% ER', defaultUrl: 'https://x.com/growth-signals/status/1982', hook: '“Thread: How lean B2B teams use shared context + AI agents to ship 6 landing tests a week.”' },
  Reddit: { color: '#ff4500', metrics: '348 upvotes · 94 comments', defaultUrl: 'https://reddit.com/r/SaaS/comments/onboarding', hook: '“Buyers in r/SaaS consistently complain about booking a 30-min call just to see pricing or UI.”' },
  TikTok: { color: '#00b4d8', metrics: '118K views · 8.3K likes · 7.1% ER', defaultUrl: 'https://tiktok.com/@saasdesign/video/771', hook: '“60-second teardown of a high-converting hero rewrite before vs after.”' },
  Facebook: { color: '#1877f2', metrics: '29.4K reach · 620 shares · 3.2% ER', defaultUrl: 'https://facebook.com/groups/b2bgrowth/posts/91', hook: '“Community breakdown of retargeting creatives that lowered demo CPA by 31%.”' },
};

export const EXP_WEBSITE_TYPES: string[] = ['Landing Page', 'Blog Post', 'Product Page', 'Documentation', 'Case Study', 'Research Article'];

export const EXP_FILE_TYPES: string[] = ['PDF', 'Document', 'CSV', 'Image', 'Presentation Deck', 'Plain Text / Markdown'];

export const EXP_TEXT_CATEGORIES: string[] = ['Ideas', 'Hypothesis', 'Instructions', 'Raw Notes', 'Constraints', 'Customer Feedback'];

export const EXP_JARVIS_PRESETS: { id: string; name: string; role: string; defaultOutput: string; quickPrompts: string[] }[] = [
  { id: 'content', name: 'Jarvis — Content Strategy', role: 'Content Strategy', defaultOutput: 'LinkedIn Post', quickPrompts: ['Draft 3 high-retention hooks', 'Repurpose into a LinkedIn + X pair', 'Critique against Brand Voice'] },
  { id: 'gtm', name: 'Jarvis — GTM Execution', role: 'GTM Execution', defaultOutput: 'GTM Strategy', quickPrompts: ['Synthesize launch positioning brief', 'Map ICP angles & proof points', 'Build a 14-day GTM sprint plan'] },
  { id: 'growth', name: 'Jarvis — Growth Analysis', role: 'Growth Analysis', defaultOutput: 'Growth Experiment', quickPrompts: ['Rank top 3 activation hypotheses', 'Estimate predicted vs baseline lift', 'Design an A/B hero test spec'] },
  { id: 'competitor', name: 'Jarvis — Competitor Research', role: 'Competitor Research', defaultOutput: 'Competitor Analysis', quickPrompts: ['Compare messaging gaps & wedge', 'Extract winning differentiation angles', 'Build objection battlecard'] },
  { id: 'seo', name: 'Jarvis — SEO & GEO Strategy', role: 'SEO & GEO Strategy', defaultOutput: 'Keyword Table', quickPrompts: ['Prioritize quick-win keyword clusters', 'Optimize pages for AI citations', 'Outline programmatic landing pages'] },
  { id: 'outbound', name: 'Jarvis — Outbound & Lead Gen', role: 'Outbound & Lead Gen', defaultOutput: 'Email Sequence', quickPrompts: ['Write 3-step signal-based sequence', 'Personalize opener by buyer pain', 'Send sequence via Email Plugin'] },
];

export const EXP_PLUGINS_REGISTRY: { id: string; name: string; category: string; status: string; approvalRequired: boolean; capabilities: string[]; summary: string }[] = [
  {
    id: 'plug-web-research',
    name: 'Market & Web Research',
    category: 'Research',
    status: 'Connected',
    approvalRequired: false,
    capabilities: ['Scrape competitor positioning', 'Extract SERP & pricing signals', 'Synthesize review sentiment'],
    summary: 'Fetches live page structure, positioning headlines, and public buyer signals.',
  },
  {
    id: 'plug-seo-geo',
    name: 'SEO & GEO Analyzer',
    category: 'Search & AI Visibility',
    status: 'Connected',
    approvalRequired: false,
    capabilities: ['Cluster high-intent keywords', 'Audit AI citation gaps', 'Inspect technical meta & schema'],
    summary: 'Connects directly to coLift SEO keyword clusters and AI citation visibility signals.',
  },
  {
    id: 'plug-analytics',
    name: 'Growth Analytics & Funnels',
    category: 'Analytics',
    status: 'Connected',
    approvalRequired: false,
    capabilities: ['Pull conversion baseline', 'Segment activation drop-off', 'Forecast experiment lift'],
    summary: 'Reads measured baseline conversion metrics for Predicted vs. Measured comparison.',
  },
  {
    id: 'plug-enrichment',
    name: 'ICP Lead Enrichment',
    category: 'Outbound',
    status: 'Connected',
    approvalRequired: false,
    capabilities: ['Enrich buying committee roles', 'Detect hiring & launch triggers', 'Score ICP fit'],
    summary: 'Enriches target accounts with role signals and verified intent triggers.',
  },
  {
    id: 'plug-email-sender',
    name: 'Outbound Email Dispatcher',
    category: 'External Action',
    status: 'Connected',
    approvalRequired: true,
    capabilities: ['Send outbound email sequence', 'Schedule follow-up cadence', 'Sync replies to workspace'],
    summary: 'Approval-gated external sender — pauses for explicit approval before dispatching.',
  },
  {
    id: 'plug-social-publisher',
    name: 'Social Channel Publisher',
    category: 'External Action',
    status: 'Connected',
    approvalRequired: true,
    capabilities: ['Publish LinkedIn post', 'Schedule X thread', 'Queue campaign carousel'],
    summary: 'Approval-gated publisher — requires explicit review before publishing externally.',
  },
  {
    id: 'plug-ads-sync',
    name: 'Paid Ads Manager Sync',
    category: 'Advertising',
    status: 'Pending Integration',
    approvalRequired: true,
    capabilities: ['Modify ad set budgets', 'Push creative variations', 'Pull ROAS telemetry'],
    summary: 'Pending Integration — transparently skipped during runs until ad account is connected.',
  },
  {
    id: 'plug-crm-sync',
    name: 'CRM Pipeline Writeback',
    category: 'CRM',
    status: 'Pending Integration',
    approvalRequired: true,
    capabilities: ['Update deal stages', 'Log experiment attribution', 'Create prospect lists'],
    summary: 'Pending Integration — connect HubSpot or Salesforce in Memory Connectors to activate.',
  },
];

export const EXP_EXECUTION_STAGES: string[] = [
  'Reading context',
  'Understanding objective',
  'Selecting tools',
  'Gathering information',
  'Analyzing',
  'Generating output',
  'Completed',
];

export const EXP_TEMPLATES: { id: string; name: string; category: string; summary: string; nodeCount: number }[] = [
  { id: 'content', name: 'Content Experiment', category: 'Content', summary: 'Brand Context + Social Teardowns → Jarvis → Content Variations', nodeCount: 6 },
  { id: 'gtm', name: 'GTM Experiment', category: 'GTM', summary: 'Product + ICP + Competitor URLs + Research Plugins → Jarvis → GTM Strategy', nodeCount: 6 },
  { id: 'growth', name: 'Growth Experiment', category: 'Growth', summary: 'Growth Baseline + Past Learnings + Analytics Plugin → Jarvis → Ranked Hypotheses', nodeCount: 4 },
  { id: 'seo-geo', name: 'SEO & GEO Experiment', category: 'SEO & GEO', summary: 'Website + SEO & GEO Plugins → Jarvis → Search & Citation Visibility Strategy', nodeCount: 4 },
  { id: 'outbound', name: 'Outbound Experiment', category: 'Outbound', summary: 'ICP + Pain Points + Enrichment & Approval-Gated Email Plugins → Sequence', nodeCount: 6 },
  { id: 'blank', name: 'Blank Experiment', category: 'Blank', summary: 'Clean dotted infinite canvas displaying the empty-state onboarding card.', nodeCount: 0 },
];

// Trusted SVG paths.
export const EXP_ICONS: Record<string, string> = {
  back: '<path d="M10 3.5 5.5 8l4.5 4.5"/>',
  plus: '<path d="M8 3.2v9.6M3.2 8h9.6"/>',
  cursor: '<path d="m3.5 2.5 3.6 10.5 1.8-3.8 3.8-1.8Z"/>',
  hand: '<path d="M5.5 8V3.8a1 1 0 1 1 2 0V7M7.5 7V3a1 1 0 1 1 2 0v4M9.5 7V4.2a1 1 0 1 1 2 0v5.1a4 4 0 0 1-4 4h-1a3.5 3.5 0 0 1-3.2-2.1L2.5 8.8a1 1 0 0 1 1.7-1L5.5 9"/>',
  context: '<ellipse cx="8" cy="4" rx="5" ry="1.8"/><path d="M3 4v8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V4"/><path d="M3 8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8"/>',
  social: '<circle cx="11.8" cy="3.8" r="1.6"/><circle cx="4.2" cy="8" r="1.6"/><circle cx="11.8" cy="12.2" r="1.6"/><path d="m5.6 7.1 4.8-2.4M5.6 8.9l4.8 2.4"/>',
  web: '<circle cx="8" cy="8" r="5.5"/><path d="M2.5 8h11M8 2.5a8 8 0 0 1 0 11M8 2.5a8 8 0 0 0 0 11"/>',
  file: '<path d="M4.5 2.2h4.6L12.5 5.6v8.2a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V3.2a1 1 0 0 1 1-1Z"/><path d="M9 2.2v3.5h3.5"/>',
  note: '<rect x="3" y="2.5" width="10" height="11" rx="1.6"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/>',
  mic: '<rect x="6" y="2.2" width="4" height="6.8" rx="2"/><path d="M3.8 7.8a4.2 4.2 0 0 0 8.4 0M8 12v2.2M5.8 14.2h4.4"/>',
  jarvis: '<path d="M8 2 9.5 6.1 13.6 7.6 9.5 9.1 8 13.2 6.5 9.1 2.4 7.6 6.5 6.1Z"/>',
  plugin: '<path d="M6.4 9.6 9.6 6.4"/><path d="M4.8 11.2a2.2 2.2 0 0 1 0-3.1l1.4-1.4a2.2 2.2 0 0 1 3.1 0"/><path d="M11.2 4.8a2.2 2.2 0 0 1 0 3.1L9.8 9.3a2.2 2.2 0 0 1-3.1 0"/>',
  group: '<rect x="2.5" y="2.5" width="11" height="11" rx="2" stroke-dasharray="2.5 2"/>',
  output: '<rect x="2.8" y="2.8" width="10.4" height="10.4" rx="1.8"/><path d="M5.5 6.2h5M5.5 9h5M5.5 11.2h2.8"/>',
  undo: '<path d="M4 7h6.2a2.8 2.8 0 0 1 0 5.6H8"/><path d="M6.5 4.5 4 7l2.5 2.5"/>',
  redo: '<path d="M12 7H5.8a2.8 2.8 0 0 0 0 5.6H8"/><path d="M9.5 4.5 12 7 9.5 9.5"/>',
  history: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.2l2.1 1.4"/>',
  share: '<circle cx="11.5" cy="3.8" r="1.5"/><circle cx="4.5" cy="8" r="1.5"/><circle cx="11.5" cy="12.2" r="1.5"/><path d="m5.8 7.2 4.4-2.5M5.8 8.8l4.4 2.5"/>',
  export: '<path d="M8 10V2.8M5.2 5.4 8 2.6l2.8 2.8M3 10.5v2a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2"/>',
  sun: '<circle cx="8" cy="8" r="2.8"/><path d="M8 2v1.4M8 12.6V14M2 8h1.4M12.6 8H14M3.8 3.8l1 1M11.2 11.2l1 1M12.2 3.8l-1 1M4.8 11.2l-1 1"/>',
  moon: '<path d="M12.5 10.2A5 5 0 0 1 5.8 3.5a5.3 5.3 0 1 0 6.7 6.7Z"/>',
  play: '<path d="M5 3.5 12.5 8 5 12.5Z" fill="currentColor" stroke="none"/>',
  fit: '<path d="M2.5 6V3.5A1 1 0 0 1 3.5 2.5H6M10 2.5h2.5a1 1 0 0 1 1 1V6M13.5 10v2.5a1 1 0 0 1-1 1H10M6 13.5H3.5a1 1 0 0 1-1-1V10"/>',
  map: '<path d="M2.5 4 6 2.8l4 1.4 3.5-1.2v9L10 13.2 6 11.8 2.5 13Z"/><path d="M6 2.8v9M10 4.2v9"/>',
};
