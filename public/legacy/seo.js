/* ================================================================
   coLift SEO Agent Workspace (Open SEO feature suite — minus
   Agent Beta & Reports, rendered directly inside #seo)
   Sections:
     - Dashboard (Overview / Keywords / Backlinks sub-tabs + Get started)
     - My Site: Search Console, Rank Tracking, Site Audit
     - Research: Keywords, AI Visibility, Domain Overview, Backlinks
   ================================================================ */

const SEO_STORAGE_KEY = 'colift-seo-workspace';

const DEFAULT_SEO_STATE = {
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

const SEO_ICONS = {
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

function seoIcon(name) {
  return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEO_ICONS[name] || SEO_ICONS.dashboard}</svg>`;
}

function seoEsc(v) {
  return typeof escapeHtml === 'function'
    ? escapeHtml(v)
    : String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function readSeoState() {
  try {
    const raw = typeof coliftStorageGet === 'function' ? coliftStorageGet(SEO_STORAGE_KEY) : localStorage.getItem(SEO_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SEO_STATE);
    return { ...structuredClone(DEFAULT_SEO_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_SEO_STATE);
  }
}

function writeSeoState(state) {
  try {
    const raw = JSON.stringify(state);
    if (typeof coliftStorageSet === 'function') {
      coliftStorageSet(SEO_STORAGE_KEY, raw);
    } else {
      localStorage.setItem(SEO_STORAGE_KEY, raw);
    }
  } catch {}
}

function kdPill(kd) {
  const cls = kd <= 30 ? 'seo-pill--easy' : kd <= 55 ? 'seo-pill--med' : 'seo-pill--hard';
  const label = kd <= 30 ? 'Easy' : kd <= 55 ? 'Medium' : 'Hard';
  return `<span class="seo-pill ${cls}">${kd} · ${label}</span>`;
}

function intentPill(intent) {
  const map = { Informational: 'seo-pill--info', Commercial: 'seo-pill--purple', Transactional: 'seo-pill--easy', Navigational: 'seo-pill--neutral' };
  return `<span class="seo-pill ${map[intent] || 'seo-pill--neutral'}">${seoEsc(intent)}</span>`;
}

function sparklineSvg(points) {
  const max = Math.max(...points, 1);
  const coords = points.map((v, i) => `${Math.round((i / (points.length - 1)) * 54)},${Math.round(18 - (v / max) * 14)}`).join(' ');
  return `<svg width="56" height="20" viewBox="0 0 56 20" fill="none" aria-hidden="true"><polyline points="${coords}" stroke="#5e91ba" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function lineChartSvg(seriesA, seriesB, maxA, maxB) {
  const w = 960;
  const h = 190;
  const padTop = 14;
  const padBottom = 10;
  const plotH = h - padTop - padBottom;
  const toPts = (arr, maxV) => arr.map((v, i) => {
    const x = (i / (arr.length - 1)) * w;
    const y = padTop + plotH - (v / maxV) * plotH;
    return [x, y];
  });
  const ptsA = toPts(seriesA, maxA);
  const ptsB = seriesB ? toPts(seriesB, maxB) : null;
  const pathFrom = pts => pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaA = `${pathFrom(ptsA)} L${w},${h} L0,${h} Z`;

  return `<svg class="seo-chart-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="seoAreaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5e91ba" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#5e91ba" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <line x1="0" y1="${padTop}" x2="${w}" y2="${padTop}" stroke="#f2f2f3" stroke-width="1"/>
    <line x1="0" y1="${padTop + plotH * 0.5}" x2="${w}" y2="${padTop + plotH * 0.5}" stroke="#f2f2f3" stroke-width="1"/>
    <line x1="0" y1="${h - padBottom}" x2="${w}" y2="${h - padBottom}" stroke="#eaeaea" stroke-width="1"/>
    <path d="${areaA}" fill="url(#seoAreaGrad)"/>
    ${ptsB ? `<path d="${pathFrom(ptsB)}" fill="none" stroke="#a99af4" stroke-width="2" stroke-dasharray="4 4"/>` : ''}
    <path d="${pathFrom(ptsA)}" fill="none" stroke="#111111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function renderSeoAgent(root) {
  let state = readSeoState();
  let activeSection = 'dashboard';
  let dashboardTab = 'overview';
  let showSettings = false;
  let showIntegrationModal = null;
  let notice = '';

  const getActiveProject = () => state.projects.find(p => p.id === state.activeProjectId) || state.projects[0];

  function save(msg) {
    writeSeoState(state);
    if (msg !== undefined) notice = msg;
  }

  function markStepDone(stepId, msg) {
    if (!state.completedSteps.includes(stepId)) state.completedSteps.push(stepId);
    state.skippedSteps = state.skippedSteps.filter(s => s !== stepId);
    const order = ['competitor', 'keywords', 'audit', 'agent', 'teammate', 'projects'];
    const next = order.find(id => !state.completedSteps.includes(id) && !state.skippedSteps.includes(id));
    state.expandedStep = next || null;
    save(msg);
  }

  function generateKeywordsFromSeed(seed) {
    const clean = seed.trim();
    if (!clean) return [];
    const base = clean.toLowerCase();
    const patterns = [
      [`best ${base}`, 6400, 44, '$7.80', 'Commercial', [30, 38, 44, 52, 60, 68]],
      [`${base} software`, 4900, 51, '$10.40', 'Commercial', [26, 32, 39, 44, 50, 58]],
      [`how to choose ${base}`, 3100, 22, '$3.60', 'Informational', [20, 26, 33, 41, 49, 62]],
      [`${base} pricing`, 2700, 36, '$9.20', 'Transactional', [24, 29, 31, 37, 45, 53]],
      [`${base} alternatives`, 3800, 39, '$8.90', 'Commercial', [19, 27, 36, 48, 57, 71]],
      [`${base} checklist`, 1850, 18, '$2.90', 'Informational', [15, 22, 31, 40, 54, 66]],
    ];
    return patterns.map(([keyword, volume, kd, cpc, intent, trend]) => ({ keyword, volume, kd, cpc, intent, trend }));
  }

  function renderTopBar() {
    const proj = getActiveProject();
    const groups = [
      {
        label: '',
        items: [['dashboard', 'Dashboard']],
      },
      {
        label: 'My Site',
        items: [
          ['search-console', 'Search Console'],
          ['rank-tracking', 'Rank Tracking'],
          ['site-audit', 'Site Audit'],
        ],
      },
      {
        label: 'Research',
        items: [
          ['keywords', 'Keywords'],
          ['ai-visibility', 'AI Visibility'],
          ['domain-overview', 'Domain Overview'],
          ['backlinks', 'Backlinks'],
        ],
      },
    ];

    return `<div class="seo-header-bar">
      <div class="seo-project-wrap">
        <div class="seo-project-pill">
          <span class="seo-project-avatar" aria-hidden="true">${seoEsc((proj.name || 'D')[0].toUpperCase())}</span>
          <label class="sr-only" for="seo-project-switcher">Active SEO project</label>
          <select id="seo-project-switcher" class="seo-project-select" data-seo-project>
            ${state.projects.map(p => `<option value="${seoEsc(p.id)}" ${p.id === proj.id ? 'selected' : ''}>${seoEsc(p.name)}</option>`).join('')}
          </select>
        </div>
        <span class="seo-project-domain">${seoEsc(proj.domain)}</span>
      </div>
      <div class="mem-actions">
        <button type="button" class="mem-btn" data-seo-settings aria-expanded="${String(showSettings)}">${seoIcon('settings')}<span>Project settings</span></button>
      </div>
    </div>
    <nav class="seo-nav-strip" aria-label="SEO workspace sections">
      ${groups.map(group => `
        <div class="seo-nav-group">
          ${group.label ? `<span class="seo-nav-group-label">${group.label}</span>` : ''}
          ${group.items.map(([id, label]) => `
            <button type="button" class="seo-nav-tab" data-seo-section="${id}" aria-selected="${String(activeSection === id)}">
              ${seoIcon(id)}<span>${label}</span>
            </button>
          `).join('')}
        </div>
      `).join('')}
    </nav>
    ${showSettings ? renderSettingsCard(proj) : ''}`;
  }

  function renderSettingsCard(proj) {
    return `<form class="mem-form-card" data-seo-settings-form>
      <div class="mem-form-header">
        <h3>Project settings · ${seoEsc(proj.name)}</h3>
        <button type="button" class="mem-btn mem-btn-sm" data-seo-settings-close>Close</button>
      </div>
      <div class="mem-form-grid">
        <label class="mem-field">Project name<input name="name" maxlength="50" required value="${seoEsc(proj.name)}"></label>
        <label class="mem-field">Primary domain<input name="domain" maxlength="80" required value="${seoEsc(proj.domain)}"></label>
        <label class="mem-field">Target country
          <select name="country">${['United States', 'United Kingdom', 'India', 'Canada', 'Germany', 'Global'].map(c => `<option ${proj.country === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
        </label>
        <label class="mem-field">Crawl cadence
          <select name="crawlCadence">${['Daily', 'Weekly', 'Bi-weekly', 'Manual'].map(c => `<option ${proj.crawlCadence === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
        </label>
      </div>
      <div class="mem-form-footer">
        <button type="button" class="mem-btn" data-seo-settings-close-2>Cancel</button>
        <button type="submit" class="mem-btn mem-btn-primary">Save settings</button>
      </div>
    </form>`;
  }

  function renderDashboardView() {
    const proj = getActiveProject();
    const doneCount = state.completedSteps.length;

    const steps = [
      {
        id: 'competitor',
        icon: 'domain-overview',
        title: 'Explore a competitor',
        desc: 'Find topics and links worth learning from.',
        body: `
          <label class="seo-step-form-label" for="seo-step-comp">Competitor domain</label>
          <form class="seo-step-inline" data-step-form="competitor">
            <input id="seo-step-comp" name="domain" placeholder="e.g. ahrefs.com" required>
            <button type="submit" class="mem-btn mem-btn-primary">Analyze competitor</button>
          </form>
          <button type="button" class="seo-skip-btn" data-skip-step="competitor">Skip for now</button>`,
      },
      {
        id: 'keywords',
        icon: 'bulb',
        title: 'Get keyword ideas',
        desc: 'Start from one keyword and see what people search for.',
        body: `
          <label class="seo-step-form-label" for="seo-step-seed">Seed keyword</label>
          <form class="seo-step-inline" data-step-form="keywords">
            <input id="seo-step-seed" name="seed" placeholder="e.g. running shoes" value="${seoEsc(state.seedKeyword)}" required>
            <button type="submit" class="mem-btn mem-btn-primary">Get keyword ideas</button>
          </form>
          <button type="button" class="seo-skip-btn" data-skip-step="keywords">Skip for now</button>`,
      },
      {
        id: 'audit',
        icon: 'site-audit',
        title: 'Audit your site',
        desc: 'Crawl for broken links, missing tags, and indexability problems.',
        body: `
          <label class="seo-step-form-label" for="seo-step-audit">Website URL to crawl</label>
          <form class="seo-step-inline" data-step-form="audit">
            <input id="seo-step-audit" name="url" placeholder="https://example.com" value="https://${seoEsc(proj.domain)}" required>
            <button type="submit" class="mem-btn mem-btn-primary">Run site audit</button>
          </form>
          <button type="button" class="seo-skip-btn" data-skip-step="audit">Skip for now</button>`,
      },
      {
        id: 'agent',
        icon: 'terminal',
        title: 'Connect your AI agent',
        desc: 'Use coLift SEO inside Claude or your favorite agent.',
        body: `
          <div class="seo-step-inline">
            <button type="button" class="mem-btn mem-btn-primary" data-step-connect-agent>Mark agent connected</button>
            <a class="mem-btn" href="#memory-mcp">Open Memory MCP ↗</a>
          </div>
          <button type="button" class="seo-skip-btn" data-skip-step="agent">Skip for now</button>`,
      },
      {
        id: 'teammate',
        icon: 'users',
        title: 'Invite a teammate',
        desc: 'Share the work, or keep things solo for now.',
        body: `
          <label class="seo-step-form-label" for="seo-step-email">Teammate email</label>
          <form class="seo-step-inline" data-step-form="teammate">
            <input id="seo-step-email" type="email" name="email" placeholder="teammate@company.com" required>
            <button type="submit" class="mem-btn mem-btn-primary">Send invite</button>
          </form>
          <button type="button" class="seo-skip-btn" data-skip-step="teammate">Skip for now</button>`,
      },
      {
        id: 'projects',
        icon: 'projects',
        title: 'Working on multiple websites?',
        desc: 'Create another project, or let your AI agent set up a list of sites.',
        body: `
          <form class="seo-step-inline" data-step-form="projects">
            <input name="name" placeholder="Project name (e.g. Docs site)" required maxlength="40">
            <input name="domain" placeholder="docs.example.com" required maxlength="80">
            <button type="submit" class="mem-btn mem-btn-primary">Create project</button>
          </form>
          <button type="button" class="seo-skip-btn" data-skip-step="projects">Skip for now</button>`,
      },
    ];

    let bodyHtml = '';
    if (dashboardTab === 'overview') {
      bodyHtml = `
        ${state.bannerDismissed ? '' : `
          <section class="seo-chatbot-banner" aria-label="Chatbot integrations">
            <div class="seo-chatbot-left">
              <div class="seo-chatbot-icons" aria-hidden="true">
                <span class="seo-chatbot-badge">${seoIcon('gpt')}</span>
                <span class="seo-chatbot-badge">${seoIcon('claude')}</span>
              </div>
              <div>
                <strong>Use coLift SEO in ChatGPT or Claude</strong>
                <p>Research keywords and audit your site from the chatbot you already use.</p>
              </div>
            </div>
            <div class="seo-chatbot-actions">
              <button type="button" class="mem-btn mem-btn-sm" data-seo-add-bot="ChatGPT">${seoIcon('gpt')}<span>Add to ChatGPT</span></button>
              <button type="button" class="mem-btn mem-btn-sm" data-seo-add-bot="Claude">${seoIcon('claude')}<span>Add to Claude</span></button>
              <button type="button" class="icon-button" data-seo-dismiss-banner aria-label="Dismiss banner">×</button>
            </div>
          </section>
        `}
        ${showIntegrationModal ? `
          <section class="mem-form-card">
            <div class="mem-form-header">
              <h3>Connect coLift SEO to ${seoEsc(showIntegrationModal)}</h3>
              <button type="button" class="mem-btn mem-btn-sm" data-seo-close-bot>Close</button>
            </div>
            <p class="brain-inspector-sub" style="margin-bottom:10px">Use the coLift Memory MCP endpoint inside ${seoEsc(showIntegrationModal)} to run keyword research, inspect Search Console, and trigger audits directly from chat.</p>
            <div class="mcp-copy-box">
              <span class="mcp-copy-label">SEO & Memory MCP Endpoint</span>
              <div class="mcp-copy-row">
                <code>https://mcp.colift.ai/v1/seo-memory/sse</code>
                <button type="button" class="mem-btn mem-btn-sm mem-btn-primary" data-seo-confirm-bot="${seoEsc(showIntegrationModal)}">Copy & mark connected</button>
              </div>
            </div>
          </section>
        ` : ''}
        <section class="seo-card" aria-labelledby="seo-get-started-heading">
          <header class="seo-get-started-head">
            <div>
              <h2 id="seo-get-started-heading">Get started</h2>
              <p>Research competitors and keywords, audit your site, and connect your tools.</p>
            </div>
            <div class="seo-progress-wrap">
              <span class="seo-progress-label">${doneCount} of 6 done</span>
              <div class="seo-progress-segments" aria-hidden="true">
                ${Array.from({ length: 6 }, (_, i) => `<span class="seo-progress-seg ${i < doneCount ? 'is-done' : ''}"></span>`).join('')}
              </div>
            </div>
          </header>
          <div class="seo-step-list">
            ${steps.map(step => {
              const isDone = state.completedSteps.includes(step.id);
              const isSkipped = state.skippedSteps.includes(step.id);
              const isExpanded = state.expandedStep === step.id;
              return `<div class="seo-step ${isExpanded ? 'is-expanded' : ''} ${isDone ? 'is-done' : ''}">
                <button type="button" class="seo-step-trigger" data-toggle-step="${step.id}" aria-expanded="${String(isExpanded)}">
                  <span class="seo-step-icon">${seoIcon(isDone ? 'check' : step.icon)}</span>
                  <span class="seo-step-text">
                    <span class="seo-step-title-row">
                      <strong>${step.title}</strong>
                      ${isDone ? '<span class="mem-badge mem-badge--active">Done</span>' : isSkipped ? '<span class="mem-badge mem-badge--muted">Skipped</span>' : ''}
                    </span>
                    <small>${step.desc}</small>
                  </span>
                  <span class="seo-step-chevron">${seoIcon('chevron')}</span>
                </button>
                ${isExpanded ? `<div class="seo-step-body">${step.body}</div>` : ''}
              </div>`;
            }).join('')}
          </div>
        </section>`;
    } else if (dashboardTab === 'keywords') {
      bodyHtml = `<section class="seo-card">
        <div class="flow-toolbar">
          <div><h2>Tracked & researched keywords</h2><small>${state.trackedKeywords.length} tracked · ${state.keywordIdeas.length} ideas</small></div>
          <button type="button" class="mem-btn mem-btn-sm mem-btn-primary" data-seo-section="keywords">Open Keyword Research ↗</button>
        </div>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Keyword</th><th>Position</th><th>Volume</th><th>URL</th><th>SERP Feature</th></tr></thead>
            <tbody>
              ${state.trackedKeywords.map(row => `<tr>
                <td><strong>${seoEsc(row.keyword)}</strong></td>
                <td class="seo-num">#${row.position} <span class="${row.delta >= 0 ? 'seo-delta-up' : 'seo-delta-down'}">${row.delta >= 0 ? '▲ +' + row.delta : '▼ ' + row.delta}</span></td>
                <td class="seo-num">${row.volume.toLocaleString()}</td>
                <td class="seo-mono">${seoEsc(row.url)}</td>
                <td><span class="seo-pill seo-pill--neutral">${seoEsc(row.serp)}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>`;
    } else {
      const dofollow = state.backlinks.filter(b => b.type === 'DoFollow').length;
      bodyHtml = `<section class="seo-kpi-grid">
        <div class="seo-kpi-card"><span class="seo-kpi-label">Domain Rating</span><strong class="seo-kpi-value">64</strong><span class="seo-kpi-delta seo-delta-up">+4 this month</span></div>
        <div class="seo-kpi-card"><span class="seo-kpi-label">Referring Domains</span><strong class="seo-kpi-value">${state.backlinks.length}</strong><span class="seo-kpi-delta seo-delta-up">+2 new</span></div>
        <div class="seo-kpi-card"><span class="seo-kpi-label">DoFollow Ratio</span><strong class="seo-kpi-value">${Math.round((dofollow / Math.max(1, state.backlinks.length)) * 100)}%</strong><span class="seo-kpi-delta">${dofollow} DoFollow links</span></div>
        <div class="seo-kpi-card"><span class="seo-kpi-label">Top Linking DR</span><strong class="seo-kpi-value">91</strong><span class="seo-kpi-delta">producthunt.com</span></div>
      </section>
      <section class="seo-card">
        <div class="flow-toolbar">
          <div><h2>Recent backlinks</h2><small>${seoEsc(proj.domain)}</small></div>
          <button type="button" class="mem-btn mem-btn-sm mem-btn-primary" data-seo-section="backlinks">Open Backlinks Explorer ↗</button>
        </div>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Source</th><th>DR</th><th>Anchor</th><th>Target</th><th>Type</th></tr></thead>
            <tbody>
              ${state.backlinks.slice(0, 4).map(b => `<tr>
                <td><strong>${seoEsc(b.sourceDomain)}</strong><div class="seo-mono">${seoEsc(b.sourcePage)}</div></td>
                <td class="seo-num"><span class="seo-pill seo-pill--easy">${b.dr}</span></td>
                <td>${seoEsc(b.anchor)}</td>
                <td class="seo-mono">${seoEsc(b.target)}</td>
                <td><span class="seo-pill ${b.type === 'DoFollow' ? 'seo-pill--info' : 'seo-pill--neutral'}">${b.type}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>`;
    }

    return `<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
      <div class="seo-subtabs" role="tablist" aria-label="Dashboard view tabs">
        ${[['overview', 'Overview'], ['keywords', 'Keywords'], ['backlinks', 'Backlinks']].map(([id, label]) =>
          `<button type="button" class="seo-subtab" role="tab" data-dash-tab="${id}" aria-selected="${String(dashboardTab === id)}">${label}</button>`
        ).join('')}
      </div>
      ${notice ? `<span class="mem-notice" style="margin:0">${seoEsc(notice)}</span>` : ''}
    </div>
    ${bodyHtml}`;
  }

  function renderSearchConsoleView() {
    const proj = getActiveProject();
    const ranges = {
      '28d': {
        clicks: '14,820', cDelta: '+18.4% vs prev 28d',
        impr: '312.4k', iDelta: '+22.1% vs prev 28d',
        ctr: '4.74%', ctrDelta: '+0.32%',
        pos: '8.4', posDelta: '▲ 1.6 improved',
        seriesClicks: [360, 410, 440, 490, 470, 535, 580, 610, 595, 660, 710, 760],
        seriesImpr: [72, 78, 82, 89, 86, 94, 102, 108, 112, 118, 126, 134],
        axis: ['Dec 1', 'Dec 6', 'Dec 11', 'Dec 16', 'Dec 21', 'Dec 28'],
      },
      '90d': {
        clicks: '41,290', cDelta: '+31.2% vs prev 90d',
        impr: '894.1k', iDelta: '+37.8% vs prev 90d',
        ctr: '4.62%', ctrDelta: '+0.48%',
        pos: '9.1', posDelta: '▲ 2.4 improved',
        seriesClicks: [240, 275, 310, 340, 390, 420, 465, 510, 545, 610, 680, 760],
        seriesImpr: [54, 58, 66, 72, 79, 85, 92, 101, 110, 118, 127, 134],
        axis: ['Oct 1', 'Oct 18', 'Nov 4', 'Nov 21', 'Dec 9', 'Dec 28'],
      },
      '12m': {
        clicks: '148.6k', cDelta: '+84.0% YoY',
        impr: '3.24M', iDelta: '+96.5% YoY',
        ctr: '4.58%', ctrDelta: '+0.71%',
        pos: '10.2', posDelta: '▲ 4.1 improved',
        seriesClicks: [110, 145, 190, 230, 280, 340, 390, 455, 520, 610, 690, 760],
        seriesImpr: [28, 36, 44, 52, 63, 74, 83, 94, 105, 116, 126, 134],
        axis: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'],
      },
    };
    const r = ranges[state.gscRange] || ranges['28d'];
    const queries = [
      { q: 'gtm automation platform', clicks: 2840, impr: 46200, ctr: '6.1%', pos: 3.4 },
      { q: 'coLift dashboard', clicks: 2190, impr: 18400, ctr: '11.9%', pos: 1.2 },
      { q: 'landing page experiment canvas', clicks: 1620, impr: 38900, ctr: '4.2%', pos: 6.8 },
      { q: 'icp buyer intent signals', clicks: 1410, impr: 29300, ctr: '4.8%', pos: 5.1 },
      { q: 'ai growth workspace for saas', clicks: 1180, impr: 27800, ctr: '4.2%', pos: 7.4 },
    ];

    return `<section class="seo-chatbot-banner">
      <div class="seo-chatbot-left">
        <span class="seo-chatbot-badge">${seoIcon('search-console')}</span>
        <div>
          <strong>Google Search Console · ${seoEsc(proj.domain)}</strong>
          <p>${state.gscConnected ? 'Property synced with live query and impression data.' : 'Connect your Google Search Console property to import organic performance.'}</p>
        </div>
      </div>
      <div class="mem-actions">
        <div class="seo-subtabs">
          ${['28d', '90d', '12m'].map(k => `<button type="button" class="seo-subtab" data-gsc-range="${k}" aria-selected="${String(state.gscRange === k)}">${k}</button>`).join('')}
        </div>
        <button type="button" class="mem-btn mem-btn-sm ${state.gscConnected ? '' : 'mem-btn-primary'}" data-gsc-toggle>${state.gscConnected ? 'Disconnect' : 'Connect GSC'}</button>
      </div>
    </section>
    <section class="seo-kpi-grid">
      <div class="seo-kpi-card"><span class="seo-kpi-label">Total clicks</span><strong class="seo-kpi-value">${r.clicks}</strong><span class="seo-kpi-delta seo-delta-up">${r.cDelta}</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Total impressions</span><strong class="seo-kpi-value">${r.impr}</strong><span class="seo-kpi-delta seo-delta-up">${r.iDelta}</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Average CTR</span><strong class="seo-kpi-value">${r.ctr}</strong><span class="seo-kpi-delta seo-delta-up">${r.ctrDelta}</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Average position</span><strong class="seo-kpi-value">${r.pos}</strong><span class="seo-kpi-delta seo-delta-up">${r.posDelta}</span></div>
    </section>
    <section class="seo-chart-card">
      <div class="seo-chart-head">
        <h3>Organic Clicks & Impressions</h3>
        <div class="seo-chart-legend">
          <span><i class="status-dot status-dot--dark"></i>Clicks</span>
          <span><i class="status-dot" style="background:#a99af4"></i>Impressions trend</span>
        </div>
      </div>
      ${lineChartSvg(r.seriesClicks, r.seriesImpr, 800, 145)}
      <div class="seo-chart-axis">${r.axis.map(label => `<span>${label}</span>`).join('')}</div>
    </section>
    <section class="seo-card">
      <div class="flow-toolbar"><h2>Top Search Queries</h2><small>Sorted by clicks · ${state.gscRange}</small></div>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead><tr><th>Query</th><th>Clicks</th><th>Impressions</th><th>CTR</th><th>Avg. Position</th></tr></thead>
          <tbody>
            ${queries.map(item => `<tr>
              <td><strong>${seoEsc(item.q)}</strong></td>
              <td class="seo-num">${item.clicks.toLocaleString()}</td>
              <td class="seo-num">${item.impr.toLocaleString()}</td>
              <td class="seo-num">${item.ctr}</td>
              <td class="seo-num"><span class="seo-pill ${item.pos <= 5 ? 'seo-pill--easy' : 'seo-pill--med'}">${item.pos}</span></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  function renderRankTrackingView() {
    const tracked = state.trackedKeywords;
    const top3 = tracked.filter(k => k.position <= 3).length;
    const top10 = tracked.filter(k => k.position <= 10).length;
    const avgPos = tracked.length ? (tracked.reduce((s, k) => s + k.position, 0) / tracked.length).toFixed(1) : '—';

    return `<section class="seo-kpi-grid">
      <div class="seo-kpi-card"><span class="seo-kpi-label">Tracked keywords</span><strong class="seo-kpi-value">${tracked.length}</strong><span class="seo-kpi-delta">Daily rank checks</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Top 3 positions</span><strong class="seo-kpi-value">${top3}</strong><span class="seo-kpi-delta seo-delta-up">High visibility</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Top 10 positions</span><strong class="seo-kpi-value">${top10}</strong><span class="seo-kpi-delta">${Math.round((top10 / Math.max(1, tracked.length)) * 100)}% page one</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Avg. position</span><strong class="seo-kpi-value">${avgPos}</strong><span class="seo-kpi-delta seo-delta-up">▲ +2.6 vs last week</span></div>
    </section>
    <form class="mem-form-card" data-rank-add-form>
      <div class="mem-form-header"><h3>Add keyword to Rank Tracking</h3></div>
      <div class="seo-step-inline">
        <input name="keyword" placeholder="Keyword to monitor (e.g. ai outbound platform)" required maxlength="90">
        <input name="url" placeholder="Target path (e.g. /features)" value="/" maxlength="90" style="max-width:200px">
        <select name="device" style="height:36px;border:1px solid var(--line-control);border-radius:8px;padding:0 10px;background:var(--bg);font-size:12px">
          <option>Desktop</option><option>Mobile</option>
        </select>
        <button type="submit" class="mem-btn mem-btn-primary">＋ Track keyword</button>
      </div>
    </form>
    <section class="seo-card">
      <div class="flow-toolbar"><h2>Tracked Keyword Positions</h2><small>${seoEsc(notice || 'Updated daily across Desktop & Mobile SERPs')}</small></div>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead><tr><th>Keyword</th><th>Rank</th><th>Best</th><th>Volume</th><th>Target URL</th><th>Device</th><th>SERP</th><th></th></tr></thead>
          <tbody>
            ${tracked.map(k => `<tr>
              <td><strong>${seoEsc(k.keyword)}</strong></td>
              <td class="seo-num">#${k.position} <span class="${k.delta >= 0 ? 'seo-delta-up' : 'seo-delta-down'}">${k.delta >= 0 ? '▲ +' + k.delta : '▼ ' + k.delta}</span></td>
              <td class="seo-num">#${k.best}</td>
              <td class="seo-num">${k.volume.toLocaleString()}</td>
              <td class="seo-mono">${seoEsc(k.url)}</td>
              <td><span class="seo-pill seo-pill--neutral">${seoEsc(k.device)}</span></td>
              <td><span class="seo-pill seo-pill--info">${seoEsc(k.serp)}</span></td>
              <td><button type="button" class="mem-btn mem-btn-sm mem-btn-ghost mem-btn-danger" data-rank-del="${seoEsc(k.id)}" aria-label="Remove ${seoEsc(k.keyword)}">×</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  function renderSiteAuditView() {
    const proj = getActiveProject();
    const openErrors = state.auditIssues.filter(i => i.severity === 'Error' && !i.resolved).length;
    const openWarnings = state.auditIssues.filter(i => i.severity === 'Warning' && !i.resolved).length;
    const openNotices = state.auditIssues.filter(i => i.severity === 'Notice' && !i.resolved).length;
    const healthScore = Math.max(45, Math.min(100, 100 - openErrors * 8 - openWarnings * 4 - openNotices * 2));
    const circumference = 2 * Math.PI * 44;
    const dashOffset = circumference * (1 - healthScore / 100);

    return `<section class="seo-audit-top">
      <div class="seo-gauge-card">
        <div class="seo-gauge-wrap">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#f2f2f3" stroke-width="8"/>
            <circle cx="50" cy="50" r="44" fill="none" stroke="${healthScore >= 85 ? '#16a34a' : '#f59e0b'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
          </svg>
          <div class="seo-gauge-center">
            <strong>${healthScore}</strong>
            <span>Health score</span>
          </div>
        </div>
        <span class="seo-kpi-delta" style="margin-top:10px">Last crawl · ${seoEsc(state.lastCrawl)}</span>
      </div>
      <div class="seo-kpi-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <div class="seo-kpi-card"><span class="seo-kpi-label">Pages crawled</span><strong class="seo-kpi-value">48</strong><span class="seo-kpi-delta">${seoEsc(proj.domain)}</span></div>
        <div class="seo-kpi-card"><span class="seo-kpi-label">Errors</span><strong class="seo-kpi-value">${openErrors}</strong><span class="seo-kpi-delta ${openErrors ? 'seo-delta-down' : 'seo-delta-up'}">${openErrors ? 'Needs immediate fix' : 'Zero critical errors'}</span></div>
        <div class="seo-kpi-card"><span class="seo-kpi-label">Warnings</span><strong class="seo-kpi-value">${openWarnings}</strong><span class="seo-kpi-delta">On-page & Core Web Vitals</span></div>
        <div class="seo-kpi-card"><span class="seo-kpi-label">Notices</span><strong class="seo-kpi-value">${openNotices}</strong><span class="seo-kpi-delta">Accessibility & metadata</span></div>
      </div>
    </section>
    <section class="seo-card">
      <div class="flow-toolbar">
        <div><h2>Crawl Findings & Technical Checks</h2><small>${seoEsc(notice || 'Toggle any issue as resolved to recalculate site health.')}</small></div>
        <button type="button" class="mem-btn mem-btn-sm mem-btn-primary" data-audit-recrawl>Run new crawl</button>
      </div>
      <div>
        ${state.auditIssues.map(issue => {
          const pillCls = issue.severity === 'Error' ? 'seo-pill--hard' : issue.severity === 'Warning' ? 'seo-pill--med' : issue.severity === 'Notice' ? 'seo-pill--info' : 'seo-pill--easy';
          return `<div class="seo-issue-row ${issue.resolved ? 'is-resolved' : ''}">
            <div style="min-width:0;flex:1">
              <div class="ctx-title-row">
                <span class="seo-pill ${pillCls}">${issue.severity}</span>
                <strong>${seoEsc(issue.title)}</strong>
                <span class="mem-badge tabular-nums">${issue.pages} pages</span>
                <span class="mem-badge">${seoEsc(issue.category)}</span>
              </div>
              <p class="ctx-snippet">${seoEsc(issue.fix)}</p>
            </div>
            ${issue.severity === 'Passed' ? '<span class="mem-badge mem-badge--active">Passed</span>' : `
              <label class="ck-switch" style="flex:none">
                <input type="checkbox" data-audit-resolve="${seoEsc(issue.id)}" ${issue.resolved ? 'checked' : ''}>
                <span>${issue.resolved ? 'Resolved' : 'Mark resolved'}</span>
              </label>
            `}
          </div>`;
        }).join('')}
      </div>
    </section>`;
  }

  function renderKeywordsView() {
    const trackedNames = new Set(state.trackedKeywords.map(k => k.keyword.toLowerCase()));
    return `<form class="mem-form-card" data-kw-research-form>
      <div class="mem-form-header">
        <h3>Keyword Ideas Generator</h3>
        <span class="mem-badge tabular-nums">${state.keywordIdeas.length} ideas</span>
      </div>
      <div class="seo-step-inline">
        <input name="seed" placeholder="Enter seed keyword (e.g. running shoes, b2b outbound)" value="${seoEsc(state.seedKeyword)}" required>
        <button type="submit" class="mem-btn mem-btn-primary">Get keyword ideas</button>
      </div>
    </form>
    <section class="seo-card">
      <div class="flow-toolbar">
        <div><h2>Keyword Opportunities</h2><small>${seoEsc(notice || (state.seedKeyword ? `Results for “${state.seedKeyword}”` : 'Showing high-potential GTM & SEO keyword ideas'))}</small></div>
        <button type="button" class="mem-btn mem-btn-sm" data-seo-section="rank-tracking">View Rank Tracking ↗</button>
      </div>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead><tr><th>Keyword</th><th>Volume</th><th>KD %</th><th>CPC</th><th>Intent</th><th>Trend</th><th>Action</th></tr></thead>
          <tbody>
            ${state.keywordIdeas.map((item, idx) => {
              const isTracked = trackedNames.has(item.keyword.toLowerCase());
              return `<tr>
                <td><strong>${seoEsc(item.keyword)}</strong></td>
                <td class="seo-num">${item.volume.toLocaleString()}</td>
                <td>${kdPill(item.kd)}</td>
                <td class="seo-num">${seoEsc(item.cpc)}</td>
                <td>${intentPill(item.intent)}</td>
                <td>${sparklineSvg(item.trend)}</td>
                <td><button type="button" class="mem-btn mem-btn-sm ${isTracked ? '' : 'mem-btn-primary'}" data-kw-track="${idx}" ${isTracked ? 'disabled' : ''}>${isTracked ? 'Tracked' : '＋ Track'}</button></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  function renderAiVisibilityView() {
    const engines = [
      { name: 'ChatGPT', score: 68, detail: 'Cited in 3 of 4 prompts', color: '#111111' },
      { name: 'Claude', score: 78, detail: 'Avg. citation rank #1.5', color: '#f2bc79' },
      { name: 'Perplexity', score: 64, detail: 'Direct source links active', color: '#85b6f9' },
      { name: 'Google AI Overview', score: 52, detail: '2 overview citations', color: '#83ceac' },
    ];
    const pillFor = status => {
      if (status.startsWith('Cited')) return `<span class="seo-pill seo-pill--easy">${seoEsc(status)}</span>`;
      if (status === 'Mentioned') return `<span class="seo-pill seo-pill--med">Mentioned</span>`;
      return `<span class="seo-pill seo-pill--neutral">Not cited</span>`;
    };

    return `<section class="seo-engine-grid">
      ${engines.map(eng => `
        <div class="seo-engine-card">
          <span class="seo-kpi-label">${eng.name}</span>
          <strong class="seo-kpi-value">${eng.score}%</strong>
          <span class="seo-kpi-delta">${eng.detail}</span>
          <div class="seo-engine-bar"><i style="width:${eng.score}%;background:${eng.color}"></i></div>
        </div>
      `).join('')}
    </section>
    <form class="mem-form-card" data-ai-prompt-form>
      <div class="mem-form-header"><h3>Monitor new AI search prompt</h3></div>
      <div class="seo-step-inline">
        <input name="prompt" placeholder="e.g. Best AI growth workspace with built-in SEO and outbound" required maxlength="160">
        <button type="submit" class="mem-btn mem-btn-primary">＋ Track prompt</button>
      </div>
    </form>
    <section class="seo-card">
      <div class="flow-toolbar"><h2>AI Citation & Mention Monitor</h2><small>Live tracking across ChatGPT, Claude, Perplexity, and Google AI Overviews</small></div>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead><tr><th>Prompt</th><th>ChatGPT</th><th>Claude</th><th>Perplexity</th><th>AI Overview</th></tr></thead>
          <tbody>
            ${state.aiPrompts.map(row => `<tr>
              <td><strong>${seoEsc(row.prompt)}</strong></td>
              <td>${pillFor(row.chatgpt)}</td>
              <td>${pillFor(row.claude)}</td>
              <td>${pillFor(row.perplexity)}</td>
              <td>${pillFor(row.googleAi)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  function renderDomainOverviewView() {
    const domain = state.analyzedDomain || getActiveProject().domain;
    const hash = [...domain].reduce((a, c) => a + c.charCodeAt(0), 0);
    const authority = 48 + (hash % 36);
    const traffic = (12400 + (hash % 48) * 950).toLocaleString();
    const keywordsCount = (1820 + (hash % 30) * 140).toLocaleString();
    const refDomains = 210 + (hash % 240);

    const topPages = [
      { path: '/', traffic: '6,420', share: '34%', keywords: 412 },
      { path: '/features/memory', traffic: '3,180', share: '17%', keywords: 238 },
      { path: '/guides/signal-outbound', traffic: '2,490', share: '13%', keywords: 194 },
      { path: '/templates/landing-audit', traffic: '1,910', share: '10%', keywords: 156 },
    ];
    const competitors = [
      { domain: 'semrush.com', overlap: '68%', dr: 91, traffic: '1.4M' },
      { domain: 'clay.com', overlap: '54%', dr: 78, traffic: '198k' },
      { domain: 'mutinyhq.com', overlap: '47%', dr: 71, traffic: '42.3k' },
      { domain: 'apollo.io', overlap: '39%', dr: 84, traffic: '612k' },
    ];

    return `<form class="mem-form-card" data-domain-form>
      <div class="mem-form-header"><h3>Analyze any domain or competitor</h3></div>
      <div class="seo-step-inline">
        <input name="domain" placeholder="Enter domain (e.g. colift.ai or competitor.com)" value="${seoEsc(domain)}" required maxlength="90">
        <button type="submit" class="mem-btn mem-btn-primary">Analyze domain</button>
      </div>
    </form>
    <section class="seo-kpi-grid">
      <div class="seo-kpi-card"><span class="seo-kpi-label">Authority Score</span><strong class="seo-kpi-value">${authority}</strong><span class="seo-kpi-delta">${seoEsc(domain)}</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Est. Organic Traffic</span><strong class="seo-kpi-value">${traffic}</strong><span class="seo-kpi-delta seo-delta-up">+14.8% MoM</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Organic Keywords</span><strong class="seo-kpi-value">${keywordsCount}</strong><span class="seo-kpi-delta">Top 100 rankings</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Referring Domains</span><strong class="seo-kpi-value">${refDomains}</strong><span class="seo-kpi-delta">76% DoFollow</span></div>
    </section>
    <section class="seo-chart-card">
      <div class="seo-chart-head">
        <h3>Organic Search Traffic Trend · ${seoEsc(domain)}</h3>
        <span class="mem-badge">Last 6 months</span>
      </div>
      ${lineChartSvg([38, 44, 51, 59, 68, 79, 86, 94], null, 100, 100)}
      <div class="seo-chart-axis"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
    </section>
    <div class="seo-two-col">
      <section class="seo-card">
        <div class="flow-toolbar"><h2>Top Organic Pages</h2></div>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Page</th><th>Traffic</th><th>Share</th><th>KWs</th></tr></thead>
            <tbody>
              ${topPages.map(p => `<tr><td class="seo-mono">${seoEsc(p.path)}</td><td class="seo-num">${p.traffic}</td><td class="seo-num">${p.share}</td><td class="seo-num">${p.keywords}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
      <section class="seo-card">
        <div class="flow-toolbar"><h2>Top Organic Competitors</h2></div>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Competitor</th><th>Overlap</th><th>DR</th><th>Traffic</th></tr></thead>
            <tbody>
              ${competitors.map(c => `<tr><td><button type="button" class="mem-btn mem-btn-sm mem-btn-ghost" data-quick-domain="${seoEsc(c.domain)}" style="padding:0;font-weight:600;color:var(--ink)">${seoEsc(c.domain)} ↗</button></td><td class="seo-num">${c.overlap}</td><td class="seo-num">${c.dr}</td><td class="seo-num">${c.traffic}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div>`;
  }

  function renderBacklinksView() {
    const dofollow = state.backlinks.filter(b => b.type === 'DoFollow').length;
    const newCount = state.backlinks.filter(b => b.status === 'New').length;
    return `<section class="seo-kpi-grid">
      <div class="seo-kpi-card"><span class="seo-kpi-label">Domain Rating</span><strong class="seo-kpi-value">64</strong><span class="seo-kpi-delta seo-delta-up">+4 this month</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Referring Domains</span><strong class="seo-kpi-value">${state.backlinks.length}</strong><span class="seo-kpi-delta seo-delta-up">+${newCount} new</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">DoFollow Links</span><strong class="seo-kpi-value">${dofollow}</strong><span class="seo-kpi-delta">${Math.round((dofollow / Math.max(1, state.backlinks.length)) * 100)}% of total</span></div>
      <div class="seo-kpi-card"><span class="seo-kpi-label">Avg. Source DR</span><strong class="seo-kpi-value">${Math.round(state.backlinks.reduce((s, b) => s + b.dr, 0) / Math.max(1, state.backlinks.length))}</strong><span class="seo-kpi-delta">High editorial trust</span></div>
    </section>
    <form class="mem-form-card" data-bl-add-form>
      <div class="mem-form-header"><h3>Add backlink to monitor</h3></div>
      <div class="seo-step-inline">
        <input name="sourceDomain" placeholder="Source domain (e.g. techcrunch.com)" required maxlength="80">
        <input name="anchor" placeholder="Anchor text" required maxlength="80">
        <select name="type" style="height:36px;border:1px solid var(--line-control);border-radius:8px;padding:0 10px;background:var(--bg);font-size:12px">
          <option>DoFollow</option><option>NoFollow</option>
        </select>
        <button type="submit" class="mem-btn mem-btn-primary">＋ Add backlink</button>
      </div>
    </form>
    <section class="seo-card">
      <div class="flow-toolbar"><h2>Backlinks Profile</h2><small>${seoEsc(notice || 'Referring pages, authority ratings, and anchor distribution')}</small></div>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead><tr><th>Referring Page</th><th>DR</th><th>Anchor Text</th><th>Target</th><th>Type</th><th>First Seen</th></tr></thead>
          <tbody>
            ${state.backlinks.map(b => `<tr>
              <td><strong>${seoEsc(b.sourceDomain)}</strong><div class="seo-mono">${seoEsc(b.sourcePage)}</div></td>
              <td class="seo-num"><span class="seo-pill seo-pill--easy">${b.dr}</span></td>
              <td>${seoEsc(b.anchor)}</td>
              <td class="seo-mono">${seoEsc(b.target)}</td>
              <td><span class="seo-pill ${b.type === 'DoFollow' ? 'seo-pill--info' : 'seo-pill--neutral'}">${b.type}</span></td>
              <td class="seo-num">${seoEsc(b.firstSeen)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  function draw() {
    const viewMap = {
      dashboard: renderDashboardView,
      'search-console': renderSearchConsoleView,
      'rank-tracking': renderRankTrackingView,
      'site-audit': renderSiteAuditView,
      keywords: renderKeywordsView,
      'ai-visibility': renderAiVisibilityView,
      'domain-overview': renderDomainOverviewView,
      backlinks: renderBacklinksView,
    };

    root.innerHTML = `<div class="seo-root">
      ${renderTopBar()}
      ${(viewMap[activeSection] || renderDashboardView)()}
    </div>`;

    bindEvents();
  }

  function bindEvents() {
    root.querySelector('[data-seo-project]')?.addEventListener('change', e => {
      state.activeProjectId = e.target.value;
      const proj = getActiveProject();
      state.analyzedDomain = proj.domain;
      save(`Switched active project to ${proj.name}.`);
      draw();
    });

    root.querySelector('[data-seo-settings]')?.addEventListener('click', () => {
      showSettings = !showSettings;
      draw();
    });

    root.querySelectorAll('[data-seo-settings-close], [data-seo-settings-close-2]').forEach(btn =>
      btn.addEventListener('click', () => { showSettings = false; draw(); })
    );

    root.querySelector('[data-seo-settings-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const proj = getActiveProject();
      proj.name = e.target.elements.name.value.trim() || proj.name;
      proj.domain = e.target.elements.domain.value.trim().replace(/^https?:\/\//, '') || proj.domain;
      proj.country = e.target.elements.country.value;
      proj.crawlCadence = e.target.elements.crawlCadence.value;
      state.analyzedDomain = proj.domain;
      showSettings = false;
      save(`Saved settings for ${proj.name}.`);
      draw();
    });

    root.querySelectorAll('[data-seo-section]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSection = btn.dataset.seoSection;
        notice = '';
        draw();
      });
    });

    root.querySelectorAll('[data-dash-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        dashboardTab = btn.dataset.dashTab;
        draw();
      });
    });

    root.querySelector('[data-seo-dismiss-banner]')?.addEventListener('click', () => {
      state.bannerDismissed = true;
      showIntegrationModal = null;
      save();
      draw();
    });

    root.querySelectorAll('[data-seo-add-bot]').forEach(btn => {
      btn.addEventListener('click', () => {
        showIntegrationModal = btn.dataset.seoAddBot;
        draw();
      });
    });

    root.querySelector('[data-seo-close-bot]')?.addEventListener('click', () => {
      showIntegrationModal = null;
      draw();
    });

    root.querySelector('[data-seo-confirm-bot]')?.addEventListener('click', e => {
      const bot = e.target.dataset.seoConfirmBot;
      navigator.clipboard?.writeText('https://mcp.colift.ai/v1/seo-memory/sse').catch(() => {});
      showIntegrationModal = null;
      markStepDone('agent', `Copied endpoint for ${bot} and marked AI agent connected.`);
      draw();
    });

    root.querySelectorAll('[data-toggle-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleStep;
        state.expandedStep = state.expandedStep === id ? null : id;
        save();
        draw();
      });
    });

    root.querySelectorAll('[data-skip-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.skipStep;
        if (!state.skippedSteps.includes(id)) state.skippedSteps.push(id);
        const order = ['competitor', 'keywords', 'audit', 'agent', 'teammate', 'projects'];
        const idx = order.indexOf(id);
        state.expandedStep = order.slice(idx + 1).find(s => !state.completedSteps.includes(s)) || null;
        save('Step skipped for now.');
        draw();
      });
    });

    root.querySelector('[data-step-connect-agent]')?.addEventListener('click', () => {
      markStepDone('agent', 'Connected AI agent to coLift SEO.');
      draw();
    });

    root.querySelectorAll('[data-step-form]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const type = form.dataset.stepForm;
        if (type === 'competitor') {
          const dom = form.elements.domain.value.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
          if (!dom) return;
          state.analyzedDomain = dom;
          markStepDone('competitor', `Analyzed competitor ${dom}.`);
          activeSection = 'domain-overview';
          draw();
        } else if (type === 'keywords') {
          const seed = form.elements.seed.value.trim();
          if (!seed) return;
          state.seedKeyword = seed;
          state.keywordIdeas = generateKeywordsFromSeed(seed);
          markStepDone('keywords', `Generated ${state.keywordIdeas.length} keyword ideas for “${seed}”.`);
          activeSection = 'keywords';
          draw();
        } else if (type === 'audit') {
          state.lastCrawl = 'Just now';
          markStepDone('audit', 'Completed site audit crawl.');
          activeSection = 'site-audit';
          draw();
        } else if (type === 'teammate') {
          const email = form.elements.email.value.trim();
          if (!email) return;
          state.teammates.push(email);
          markStepDone('teammate', `Invited ${email} to coLift SEO.`);
          draw();
        } else if (type === 'projects') {
          const name = form.elements.name.value.trim();
          const domain = form.elements.domain.value.trim().replace(/^https?:\/\//, '');
          if (!name || !domain) return;
          const newProj = { id: 'proj-' + coliftUid().slice(0, 6), name, domain, country: 'United States', engine: 'Google', crawlCadence: 'Weekly' };
          state.projects.push(newProj);
          state.activeProjectId = newProj.id;
          state.analyzedDomain = domain;
          markStepDone('projects', `Created project “${name}” (${domain}).`);
          draw();
        }
      });
    });

    // Search Console handlers
    root.querySelectorAll('[data-gsc-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.gscRange = btn.dataset.gscRange;
        save();
        draw();
      });
    });
    root.querySelector('[data-gsc-toggle]')?.addEventListener('click', () => {
      state.gscConnected = !state.gscConnected;
      save(state.gscConnected ? 'Connected Google Search Console.' : 'Disconnected Google Search Console.');
      draw();
    });

    // Rank Tracking handlers
    root.querySelector('[data-rank-add-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const kw = e.target.elements.keyword.value.trim();
      if (!kw) return;
      state.trackedKeywords.unshift({
        id: 'rk-' + coliftUid().slice(0, 6),
        keyword: kw,
        position: 8 + (state.trackedKeywords.length % 12),
        delta: 2,
        best: 7,
        volume: 1400 + (state.trackedKeywords.length * 320),
        url: e.target.elements.url.value.trim() || '/',
        device: e.target.elements.device.value,
        serp: 'AI Overview',
      });
      save(`Added “${kw}” to Rank Tracking.`);
      draw();
    });
    root.querySelectorAll('[data-rank-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.trackedKeywords = state.trackedKeywords.filter(k => k.id !== btn.dataset.rankDel);
        save('Removed keyword from Rank Tracking.');
        draw();
      });
    });

    // Site Audit handlers
    root.querySelector('[data-audit-recrawl]')?.addEventListener('click', () => {
      state.lastCrawl = 'Just now';
      markStepDone('audit', 'Site audit crawl refreshed.');
      draw();
    });
    root.querySelectorAll('[data-audit-resolve]').forEach(cb => {
      cb.addEventListener('change', () => {
        const issue = state.auditIssues.find(i => i.id === cb.dataset.auditResolve);
        if (!issue) return;
        issue.resolved = cb.checked;
        save(issue.resolved ? `Marked “${issue.title}” resolved.` : `Reopened “${issue.title}”.`);
        draw();
      });
    });

    // Keywords Research handlers
    root.querySelector('[data-kw-research-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const seed = e.target.elements.seed.value.trim();
      if (!seed) return;
      state.seedKeyword = seed;
      state.keywordIdeas = generateKeywordsFromSeed(seed);
      markStepDone('keywords', `Generated ${state.keywordIdeas.length} ideas for “${seed}”.`);
      draw();
    });
    root.querySelectorAll('[data-kw-track]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = state.keywordIdeas[Number(btn.dataset.kwTrack)];
        if (!item) return;
        state.trackedKeywords.unshift({
          id: 'rk-' + coliftUid().slice(0, 6),
          keyword: item.keyword,
          position: 9,
          delta: 3,
          best: 9,
          volume: item.volume,
          url: '/',
          device: 'Desktop',
          serp: 'AI Overview',
        });
        save(`Added “${item.keyword}” to Rank Tracking.`);
        draw();
      });
    });

    // AI Visibility handlers
    root.querySelector('[data-ai-prompt-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const prompt = e.target.elements.prompt.value.trim();
      if (!prompt) return;
      state.aiPrompts.unshift({
        id: 'ai-' + coliftUid().slice(0, 6),
        prompt,
        chatgpt: 'Cited #2',
        claude: 'Cited #1',
        perplexity: 'Mentioned',
        googleAi: 'Mentioned',
      });
      save('Added prompt to AI Visibility monitor.');
      draw();
    });

    // Domain Overview handlers
    root.querySelector('[data-domain-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const dom = e.target.elements.domain.value.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      if (!dom) return;
      state.analyzedDomain = dom;
      save(`Analyzed ${dom}.`);
      draw();
    });
    root.querySelectorAll('[data-quick-domain]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.analyzedDomain = btn.dataset.quickDomain;
        save(`Analyzed ${state.analyzedDomain}.`);
        draw();
      });
    });

    // Backlinks handlers
    root.querySelector('[data-bl-add-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const sourceDomain = e.target.elements.sourceDomain.value.trim().replace(/^https?:\/\//, '');
      const anchor = e.target.elements.anchor.value.trim();
      if (!sourceDomain || !anchor) return;
      state.backlinks.unshift({
        id: 'bl-' + coliftUid().slice(0, 6),
        sourceDomain,
        sourcePage: '/article',
        dr: 72,
        anchor,
        target: '/',
        type: e.target.elements.type.value,
        status: 'New',
        firstSeen: 'Just now',
      });
      save(`Added backlink from ${sourceDomain}.`);
      draw();
    });
  }

  draw();
}
