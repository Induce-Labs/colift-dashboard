/* ================================================================
   coLift Memory Layer — Stateful Local-First Modules
   Includes: Memory Hub, Company Knowledge, Contexto, Collections,
   Brain (Visual Mind Map), Connectors, and Memory MCP
   ================================================================ */

const MEM_KEYS = {
  knowledge: 'colift-company-knowledge',
  collections: 'colift-memory-collections',
  contexto: 'colift-memory-contexto',
  brain: 'colift-memory-brain',
  connectors: 'colift-memory-connectors',
  mcp: 'colift-memory-mcp',
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readMem(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function writeMem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const DEFAULT_COMPANY_KNOWLEDGE = [
  {
    id: 'ck-overview',
    title: 'Company Overview & Mission',
    category: 'Company Profile',
    source: 'Predefined',
    active: true,
    tags: ['onboarding', 'positioning'],
    content: 'All-in-one go-to-market platform uniting marketing, multi-channel outbound, landing page experimentation, and ICP signal intelligence in one workspace.',
  },
  {
    id: 'ck-offer',
    title: 'Product Positioning & Core Offer',
    category: 'Product & Offer',
    source: 'Predefined',
    active: true,
    tags: ['value-prop', 'messaging'],
    content: 'Replaces disconnected point tools so lean growth teams can ship landing page tests, run outbound plays, and act on live buyer intent without manual handoffs.',
  },
  {
    id: 'ck-icp',
    title: 'Ideal Customer Profile (ICP)',
    category: 'ICP & Personas',
    source: 'Predefined',
    active: true,
    tags: ['buyers', 'segments'],
    content: 'Seed to Series B SaaS founders, Heads of Growth, and GTM engineers at teams of 5–80 looking to turn website traffic and social intent into qualified pipeline.',
  },
  {
    id: 'ck-voice',
    title: 'Brand Voice & Writing Rules',
    category: 'Brand Voice',
    source: 'Predefined',
    active: true,
    tags: ['editorial', 'tone'],
    content: 'Direct, concrete, and calm editorial voice. Lead with measurable outcomes, keep sentences concise, and avoid generic hype or buzzwords.',
  },
  {
    id: 'ck-competitors',
    title: 'Competitive Differentiation',
    category: 'Competitors',
    source: 'Predefined',
    active: true,
    tags: ['battlecard', 'objections'],
    content: 'Unlike single-channel outbound tools or standalone page builders, our shared Memory layer feeds customer context automatically into every agent and experiment.',
  },
];

const KNOWLEDGE_TEMPLATES = [
  {
    title: 'Objection Handling Playbook',
    category: 'Product & Offer',
    tags: ['sales', 'objections'],
    content: 'Common prospect questions on implementation speed, tool consolidation, and security — paired with concise, proof-backed answers.',
  },
  {
    title: 'Customer Proof & Case Studies',
    category: 'Proof & Case Studies',
    tags: ['metrics', 'social-proof'],
    content: 'Verified conversion lifts, reply-rate benchmarks, and customer quotes approved for landing pages and outbound campaigns.',
  },
  {
    title: 'Pricing & Packaging Summary',
    category: 'Product & Offer',
    tags: ['pricing', 'plans'],
    content: 'Tier breakdown, seat model, trial terms, and enterprise add-ons referenced by agents when answering buyer questions.',
  },
  {
    title: 'Target Pain Signals & Triggers',
    category: 'ICP & Personas',
    tags: ['intent', 'signals'],
    content: 'High-intent buyer triggers: hiring first growth lead, launching a new product line, redesigning pricing/hero pages, or engaging with competitor threads.',
  },
  {
    title: 'Messaging Do\'s and Don\'ts',
    category: 'Brand Voice',
    tags: ['copywriting', 'style'],
    content: 'Preferred vocabulary, formatting cadence, and phrases to avoid across cold outreach, social posts, and landing page copy.',
  },
  {
    title: 'Quarterly GTM Goals & Priorities',
    category: 'Company Profile',
    tags: ['roadmap', 'goals'],
    content: 'Primary acquisition channels, target conversion benchmarks, and top experiments prioritized for the current quarter.',
  },
];

const DEFAULT_COLLECTIONS = [
  {
    id: 'imported-folders',
    name: 'Imported folders',
    description: 'Folders from Google Drive and databases from Notion, kept together.',
    color: 'pink',
    sheets: ['Drive', 'Notion'],
    glyph: '▲',
    builtin: true,
  },
  {
    id: 'links',
    name: 'Links',
    description: 'Web pages and articles, plus YouTube, LinkedIn, X and Instagram links.',
    color: 'peach',
    sheets: ['Articles', 'YouTube'],
    glyph: '↗',
    builtin: true,
  },
  {
    id: 'images-screenshots',
    name: 'Images/Screenshots',
    description: 'Images from any webpage, photos, UI screenshots and Instagram photo posts.',
    color: 'blue',
    sheets: ['Screenshots', 'Photos'],
    glyph: 'img',
    builtin: true,
  },
  {
    id: 'texts',
    name: 'Texts',
    description: 'Highlighted selections, quotes, short notes and post text from the extension.',
    color: 'mint',
    sheets: ['Quotes', 'Notes'],
    glyph: 'Aa',
    builtin: true,
  },
  {
    id: 'other-formats',
    name: 'Other formats',
    description: 'PDFs, Word docs, spreadsheets, slides and other files.',
    color: 'lavender',
    sheets: ['PDF', 'Docs'],
    glyph: 'PDF',
    builtin: true,
  },
];

const DEFAULT_CONTEXTO_ITEMS = [
  {
    id: 'ctx-1',
    title: 'SaaS Onboarding Teardown — 14 High-Converting Flows',
    collectionId: 'links',
    source: 'YouTube',
    url: 'https://youtube.com/watch?v=onboarding-teardown',
    snippet: 'Breakdown of interactive first-minute product tours that increased demo-to-activation conversion by 28%.',
    savedAt: '2h ago',
    pinned: true,
  },
  {
    id: 'ctx-2',
    title: 'Q4 Growth Experiments & ICP Interview Notes',
    collectionId: 'imported-folders',
    source: 'Google Drive',
    url: 'drive://Growth/Q4-Experiments',
    snippet: '18 customer discovery transcripts, funnel drop-off screenshots, and prioritized landing page hypotheses.',
    savedAt: '5h ago',
    pinned: true,
  },
  {
    id: 'ctx-3',
    title: 'Buyer quote on self-serve product walkthroughs',
    collectionId: 'texts',
    source: 'Highlighted note',
    url: '',
    snippet: '“We skip booking a call if we cannot see how the workspace actually feels in the first 30 seconds on the homepage.”',
    savedAt: 'Yesterday',
    pinned: false,
  },
  {
    id: 'ctx-4',
    title: 'Above-the-Fold Hero & Proof Benchmark Grid',
    collectionId: 'images-screenshots',
    source: 'UI Screenshot',
    url: '',
    snippet: 'Visual capture comparing minimal hairline SaaS hero layouts, social proof bars, and primary CTA placement.',
    savedAt: 'Yesterday',
    pinned: false,
  },
  {
    id: 'ctx-5',
    title: 'Enterprise GTM Messaging & Pricing Deck.pdf',
    collectionId: 'other-formats',
    source: 'PDF',
    url: '',
    snippet: 'Updated 16-slide positioning deck covering annual plan tiers, security FAQ, and ROI calculator assumptions.',
    savedAt: '2 days ago',
    pinned: false,
  },
  {
    id: 'ctx-6',
    title: 'Product Messaging & Changelog Wiki',
    collectionId: 'imported-folders',
    source: 'Notion',
    url: 'notion://workspace/product-messaging',
    snippet: 'Synced Notion database with feature release briefs, positioning angles, and approved customer quotes.',
    savedAt: '3 days ago',
    pinned: false,
  },
  {
    id: 'ctx-7',
    title: 'Signal-Based Outbound Playbook Thread',
    collectionId: 'links',
    source: 'X / Article',
    url: 'https://x.com/growth-signals-playbook',
    snippet: 'How to pair website visitor signals and social engagement triggers into warm, low-volume outbound sequences.',
    savedAt: '4 days ago',
    pinned: false,
  },
];

const DEFAULT_BRAIN_GRAPH = {
  nodes: [
    { id: 'root', title: 'coLift Memory', kind: 'Core', color: '#111111', x: 370, y: 260, root: true, notes: 'Central memory graph connecting Company Knowledge, Contexto items, Collections, Connectors, and MCP clients.' },
    { id: 'n-ck', title: 'Company Knowledge', kind: 'Knowledge', color: '#f2bc79', x: 220, y: 138, notes: 'Predefined onboarding knowledge and custom positioning guidelines.' },
    { id: 'n-icp', title: 'ICP & Personas', kind: 'Knowledge', color: '#f2bc79', x: 92, y: 74, notes: 'Seed to Series B SaaS founders and Heads of Growth.' },
    { id: 'n-voice', title: 'Brand Voice', kind: 'Knowledge', color: '#f2bc79', x: 92, y: 196, notes: 'Calm, crisp editorial SaaS tone with measurable outcomes.' },
    { id: 'n-col', title: 'Collections', kind: 'Library', color: '#a99af4', x: 520, y: 138, notes: 'Structured saved folders across formats and custom workspaces.' },
    { id: 'n-links', title: 'Links & Clips', kind: 'Library', color: '#eca5c4', x: 648, y: 74, notes: 'Saved YouTube teardowns, articles, and X threads.' },
    { id: 'n-files', title: 'Imported Folders', kind: 'Library', color: '#a99af4', x: 648, y: 196, notes: 'Google Drive folders and Notion databases.' },
    { id: 'n-conn', title: 'Connectors', kind: 'Sync', color: '#83ceac', x: 220, y: 382, notes: 'Live ingestion pipelines syncing external tools into Memory.' },
    { id: 'n-tg', title: 'Telegram & Slack', kind: 'Sync', color: '#83ceac', x: 92, y: 446, notes: 'Forwarded insights, voice notes, and customer feedback threads.' },
    { id: 'n-gd', title: 'Drive & Notion', kind: 'Sync', color: '#83ceac', x: 92, y: 326, notes: 'Synced team docs, specs, and customer discovery transcripts.' },
    { id: 'n-mcp', title: 'Memory MCP', kind: 'Protocol', color: '#85b6f9', x: 520, y: 382, notes: 'Exposes coLift Memory tools to Claude Desktop, Cursor, and custom agents.' },
    { id: 'n-exp', title: 'Growth Experiments', kind: 'Action', color: '#85b6f9', x: 648, y: 446, notes: 'Feeds verified buyer signals directly into hero & outbound tests.' },
  ],
  edges: [
    ['root', 'n-ck'],
    ['n-ck', 'n-icp'],
    ['n-ck', 'n-voice'],
    ['root', 'n-col'],
    ['n-col', 'n-links'],
    ['n-col', 'n-files'],
    ['root', 'n-conn'],
    ['n-conn', 'n-tg'],
    ['n-conn', 'n-gd'],
    ['root', 'n-mcp'],
    ['n-mcp', 'n-exp'],
    ['n-ck', 'n-exp'],
  ],
};

const DEFAULT_CONNECTORS = [
  {
    id: 'telegram',
    name: 'Telegram',
    category: 'Messaging',
    description: 'Forward messages, links, voice notes, and channel highlights directly into Contexto via your private bot.',
    connected: true,
    syncMode: 'Real-time',
    targetCollection: 'links',
    indexBrain: true,
    lastSync: 'Synced 6m ago',
    itemCount: 18,
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    category: 'Knowledge & Docs',
    description: 'Sync selected Drive folders, Docs, Slides, and PDFs into Imported folders and Company Knowledge.',
    connected: true,
    syncMode: 'Hourly',
    targetCollection: 'imported-folders',
    indexBrain: true,
    lastSync: 'Synced 24m ago',
    itemCount: 42,
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Knowledge & Docs',
    description: 'Mirror product wikis, positioning specs, and CRM databases automatically into your coLift Memory layer.',
    connected: true,
    syncMode: 'Hourly',
    targetCollection: 'imported-folders',
    indexBrain: true,
    lastSync: 'Synced 1h ago',
    itemCount: 31,
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Messaging',
    description: 'Capture customer feedback threads, deal wins, and product updates from chosen Slack channels.',
    connected: false,
    syncMode: 'Real-time',
    targetCollection: 'texts',
    indexBrain: true,
    lastSync: 'Not connected',
    itemCount: 0,
  },
  {
    id: 'chrome-ext',
    name: 'Chrome Extension',
    category: 'Social & Web',
    description: 'Save web pages, highlighted text quotes, and UI screenshots from LinkedIn, X, and articles in one click.',
    connected: false,
    syncMode: 'Real-time',
    targetCollection: 'images-screenshots',
    indexBrain: true,
    lastSync: 'Not connected',
    itemCount: 0,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Knowledge & Docs',
    description: 'Index repository READMEs, release notes, and changelogs so GTM agents stay aligned with shipped code.',
    connected: false,
    syncMode: 'Daily',
    targetCollection: 'other-formats',
    indexBrain: false,
    lastSync: 'Not connected',
    itemCount: 0,
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Knowledge & Docs',
    description: 'Pull shipped roadmap milestones and upcoming launch items into Memory for campaign planning.',
    connected: false,
    syncMode: 'Hourly',
    targetCollection: 'imported-folders',
    indexBrain: true,
    lastSync: 'Not connected',
    itemCount: 0,
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'CRM & Files',
    description: 'Sync ICP account context, call summaries, and win/loss objections to sharpen outbound messaging.',
    connected: false,
    syncMode: 'Hourly',
    targetCollection: 'other-formats',
    indexBrain: true,
    lastSync: 'Not connected',
    itemCount: 0,
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'Messaging',
    description: 'Extract customer replies, newsletter research, and high-signal buyer threads into Contexto.',
    connected: false,
    syncMode: 'Manual',
    targetCollection: 'texts',
    indexBrain: false,
    lastSync: 'Not connected',
    itemCount: 0,
  },
  {
    id: 'youtube-clipper',
    name: 'YouTube Clipper',
    category: 'Social & Web',
    description: 'Automatically fetch transcripts and key takeaways whenever you save a YouTube URL to Links.',
    connected: false,
    syncMode: 'Real-time',
    targetCollection: 'links',
    indexBrain: true,
    lastSync: 'Not connected',
    itemCount: 0,
  },
];

const DEFAULT_MCP_CONFIG = {
  enabled: true,
  endpoint: 'https://mcp.colift.ai/v1/memory/sse',
  token: 'clft_mcp_live_8f42b9c1e70d9a4f',
  tools: {
    'memory.search_contexto': true,
    'memory.get_company_knowledge': true,
    'memory.list_collections': true,
    'memory.query_brain_graph': true,
    'memory.save_item': true,
    'memory.sync_connector': false,
  },
};

const MCP_TOOL_DEFS = [
  { id: 'memory.search_contexto', scope: 'Read', description: 'Search saved Contexto items across links, quotes, screenshots, and files.' },
  { id: 'memory.get_company_knowledge', scope: 'Read', description: 'Retrieve active predefined and custom Company Knowledge entries.' },
  { id: 'memory.list_collections', scope: 'Read', description: 'List all Collections folders and inspect saved item counts.' },
  { id: 'memory.query_brain_graph', scope: 'Read', description: 'Traverse Brain mind map nodes, notes, and semantic connections.' },
  { id: 'memory.save_item', scope: 'Write', description: 'Save new web clips, highlights, or notes into Contexto & Collections.' },
  { id: 'memory.sync_connector', scope: 'Action', description: 'Trigger an on-demand sync for Telegram, Google Drive, or Notion.' },
];

const CONNECTOR_SVGS = {
  telegram: '<path d="M14.5 2.5 1.8 7.5l4.4 1.6 1.7 4.4 2.4-2.3 3.4 2.5Z"/><path d="m6.2 9.1 5.4-4.2"/>',
  'google-drive': '<path d="M5.5 2.5h5l4 7-2.5 4H4l-2.5-4Z"/><path d="M5.5 2.5 9.5 9.5H14.5M1.5 9.5h8L7 13.5"/>',
  notion: '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5.5 11V5l5 6V5"/>',
  slack: '<path d="M6.5 2.5v4a1.5 1.5 0 1 1-1.5-1.5h4M9.5 13.5v-4a1.5 1.5 0 1 1 1.5 1.5H7M2.5 9.5h4a1.5 1.5 0 1 1-1.5 1.5V7M13.5 6.5h-4a1.5 1.5 0 1 1 1.5-1.5v4"/>',
  'chrome-ext': '<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2.2"/><path d="M8 5.8h5.1M6.1 9.1 3.6 4.7M9.9 9.1l-2.5 4.4"/>',
  github: '<path d="M6.2 12.8c-2.5.8-2.5-1.3-3.5-1.6m7 3v-2.1a1.8 1.8 0 0 0-.5-1.4c1.7-.2 3.5-.8 3.5-3.8a3 3 0 0 0-.8-2 2.7 2.7 0 0 0-.1-2s-.7-.2-2.1.8a7.2 7.2 0 0 0-3.8 0c-1.4-1-2.1-.8-2.1-.8a2.7 2.7 0 0 0-.1 2 3 3 0 0 0-.8 2c0 3 1.8 3.6 3.5 3.8a1.8 1.8 0 0 0-.5 1.4v2.1"/>',
  linear: '<circle cx="8" cy="8" r="5.5"/><path d="M3.8 10.2 10.2 3.8M5.5 12.2l6.7-6.7"/>',
  hubspot: '<circle cx="8" cy="8" r="2.2"/><circle cx="12.5" cy="4" r="1.2"/><circle cx="3.5" cy="11.5" r="1.2"/><circle cx="12.2" cy="12" r="1.2"/><path d="m9.6 6.5 2-1.8M6.3 9.4l-1.9 1.5M9.8 9.5l1.6 1.7"/>',
  gmail: '<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4.2 5.5-4.2"/>',
  'youtube-clipper': '<rect x="2" y="3.8" width="12" height="8.4" rx="2.2"/><path d="M6.8 6.2 10.3 8 6.8 9.8Z" fill="currentColor" stroke="none"/>',
  custom: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v6M5 8h6"/>',
};

function connectorSvg(id) {
  const path = CONNECTOR_SVGS[id] || CONNECTOR_SVGS.custom;
  return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function searchIconSvg() {
  return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.6 10.6 2.9 2.9"/></svg>';
}

function folderGlyphHtml(glyph) {
  if (glyph === 'img') {
    return '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3" width="11" height="10" rx="1.8"/><circle cx="6" cy="6.5" r="1"/><path d="m13.5 10.5-3-3-4.5 4.5"/></svg>';
  }
  return escapeHtml(glyph || '✦');
}

function memorySubnavHtml(activeId) {
  const tabs = [
    ['memory', 'Memory Hub'],
    ['company-knowledge', 'Company Knowledge'],
    ['contexto', 'Contexto'],
    ['collections', 'Collections'],
    ['brain', 'Brain'],
    ['connectors', 'Connectors'],
    ['memory-mcp', 'Memory MCP'],
  ];
  return `<nav class="memory-subnav" aria-label="Memory sections">${tabs.map(([id, label]) =>
    `<a class="memory-tab" href="#${id}" ${id === activeId ? 'aria-current="page"' : ''}>${typeof navIcon === 'function' ? navIcon(id) : ''}<span>${label}</span></a>`
  ).join('')}</nav>`;
}

function getKnowledge() { return readMem(MEM_KEYS.knowledge, DEFAULT_COMPANY_KNOWLEDGE); }
function getCollections() { return readMem(MEM_KEYS.collections, DEFAULT_COLLECTIONS); }
function getContexto() { return readMem(MEM_KEYS.contexto, DEFAULT_CONTEXTO_ITEMS); }
function getBrain() { return readMem(MEM_KEYS.brain, DEFAULT_BRAIN_GRAPH); }
function getConnectors() { return readMem(MEM_KEYS.connectors, DEFAULT_CONNECTORS); }
function getMcp() { return readMem(MEM_KEYS.mcp, DEFAULT_MCP_CONFIG); }

/* ================================================================
   1. MEMORY HUB (#memory)
   ================================================================ */

function renderMemoryHub(root) {
  const knowledge = getKnowledge();
  const contexto = getContexto();
  const collections = getCollections();
  const brain = getBrain();
  const connectors = getConnectors();
  const mcp = getMcp();

  const activeKnowledge = knowledge.filter(item => item.active).length;
  const connectedCount = connectors.filter(c => c.connected).length;
  const enabledTools = Object.values(mcp.tools).filter(Boolean).length;

  const modules = [
    {
      id: 'company-knowledge',
      title: 'Company Knowledge',
      desc: 'Central one-page library for predefined onboarding context and custom company knowledge blocks.',
      stat: `${activeKnowledge} active · ${knowledge.length} total`,
      dot: '#f2bc79',
    },
    {
      id: 'contexto',
      title: 'Contexto',
      desc: 'Recent saved items feed across links, highlighted quotes, imported folders, screenshots, and files.',
      stat: `${contexto.length} saved items`,
      dot: '#eca5c4',
    },
    {
      id: 'collections',
      title: 'Collections',
      desc: 'Browse your saved content library by format or create your own custom pastel collections.',
      stat: `${collections.length} collections`,
      dot: '#a99af4',
    },
    {
      id: 'brain',
      title: 'Brain',
      desc: 'Visual mind map board connecting company knowledge, saved items, connectors, and campaigns.',
      stat: `${brain.nodes.length} nodes · ${brain.edges.length} links`,
      dot: '#85b6f9',
    },
    {
      id: 'connectors',
      title: 'Connectors',
      desc: 'Sync Telegram, Google Drive, Notion, Slack, Chrome Extension, GitHub, and other sources.',
      stat: `${connectedCount} connected · ${connectors.length} available`,
      dot: '#83ceac',
    },
    {
      id: 'memory-mcp',
      title: 'Memory MCP',
      desc: 'Connect Claude Desktop, Cursor, or external agents directly to the coLift Memory layer.',
      stat: `${mcp.enabled ? 'Active' : 'Paused'} · ${enabledTools} tools`,
      dot: '#111111',
    },
  ];

  root.innerHTML = `${memorySubnavHtml('memory')}
    <section class="mem-kpi-grid" aria-label="Memory metrics">
      <div class="mem-kpi-card">
        <span class="mem-kpi-label">Company knowledge</span>
        <strong class="mem-kpi-value">${knowledge.length}</strong>
        <span class="mem-kpi-sub">${activeKnowledge} active in Memory</span>
      </div>
      <div class="mem-kpi-card">
        <span class="mem-kpi-label">Contexto items</span>
        <strong class="mem-kpi-value">${contexto.length}</strong>
        <span class="mem-kpi-sub">Across ${collections.length} collections</span>
      </div>
      <div class="mem-kpi-card">
        <span class="mem-kpi-label">Connected sources</span>
        <strong class="mem-kpi-value">${connectedCount}</strong>
        <span class="mem-kpi-sub">${connectors.length} total connectors</span>
      </div>
      <div class="mem-kpi-card">
        <span class="mem-kpi-label">Memory MCP</span>
        <strong class="mem-kpi-value">${enabledTools}</strong>
        <span class="mem-kpi-sub">${mcp.enabled ? 'Server active' : 'Server paused'}</span>
      </div>
    </section>
    <section class="mem-hub-grid" aria-label="Memory modules">
      ${modules.map(mod => `
        <a class="mem-hub-card" href="#${mod.id}">
          <div>
            <div class="mem-hub-top">
              <span class="mem-hub-icon">${typeof navIcon === 'function' ? navIcon(mod.id) : ''}</span>
              <span class="channel-dot" style="background:${mod.dot}" aria-hidden="true"></span>
            </div>
            <h2 style="margin-top:12px">${mod.title}</h2>
            <p>${mod.desc}</p>
          </div>
          <div class="mem-hub-meta">
            <span>${mod.stat}</span>
            <span aria-hidden="true">↗</span>
          </div>
        </a>
      `).join('')}
    </section>`;
}

/* ================================================================
   2. COMPANY KNOWLEDGE (#company-knowledge)
   ================================================================ */

function renderCompanyKnowledge(root) {
  let entries = getKnowledge();
  const categories = ['All', 'Company Profile', 'Product & Offer', 'ICP & Personas', 'Brand Voice', 'Competitors', 'Proof & Case Studies', 'Custom'];
  let activeCategory = 'All';
  let query = '';
  let editingId = null;
  let noticeText = '';

  root.innerHTML = `${memorySubnavHtml('company-knowledge')}
    <div class="mem-topbar">
      <div class="mem-search-wrap">
        ${searchIconSvg()}
        <input type="search" class="mem-search" data-ck-search placeholder="Search company knowledge…">
      </div>
      <div class="mem-actions">
        <button type="button" class="mem-btn" data-ck-toggle-templates>✦ Predefined templates</button>
        <button type="button" class="mem-btn mem-btn-primary" data-ck-add>＋ Add knowledge</button>
      </div>
    </div>
    <div class="mem-filters" data-ck-filters role="group" aria-label="Filter knowledge by category"></div>
    <section class="ck-templates" data-ck-templates hidden>
      <div class="mem-form-header">
        <h3>Add predefined knowledge block</h3>
        <button type="button" class="mem-btn mem-btn-sm" data-ck-close-templates>Close</button>
      </div>
      <div class="ck-template-grid">
        ${KNOWLEDGE_TEMPLATES.map((tpl, idx) => `
          <button type="button" class="ck-template-btn" data-ck-tpl="${idx}">
            <strong>＋ ${escapeHtml(tpl.title)}</strong>
            <small>${escapeHtml(tpl.category)}</small>
          </button>
        `).join('')}
      </div>
    </section>
    <form class="mem-form-card" data-ck-form hidden>
      <div class="mem-form-header">
        <h3 data-ck-form-title>Add company knowledge</h3>
        <button type="button" class="mem-btn mem-btn-sm" data-ck-cancel>Cancel</button>
      </div>
      <div class="mem-form-grid">
        <label class="mem-field">Title<input name="title" maxlength="100" required placeholder="e.g. Enterprise Security FAQ"></label>
        <label class="mem-field">Knowledge type
          <select name="category">${categories.slice(1).map(c => `<option value="${c}">${c}</option>`).join('')}</select>
        </label>
        <label class="mem-field">Origin
          <select name="source"><option value="Custom">Custom</option><option value="Predefined">Predefined</option></select>
        </label>
        <label class="mem-field">Tags (comma separated)<input name="tags" maxlength="120" placeholder="e.g. positioning, outbound, pricing"></label>
        <label class="mem-field full">Knowledge content<textarea name="content" rows="4" maxlength="1200" required placeholder="Write context that Jarvis, Agents, and Memory MCP should reference…"></textarea></label>
      </div>
      <div class="mem-form-footer">
        <button type="button" class="mem-btn" data-ck-cancel-2>Cancel</button>
        <button type="submit" class="mem-btn mem-btn-primary">Save knowledge</button>
      </div>
    </form>
    <p class="mem-notice" data-ck-notice role="status"></p>
    <div class="ck-grid" data-ck-list></div>`;

  const searchInput = root.querySelector('[data-ck-search]');
  const filtersEl = root.querySelector('[data-ck-filters]');
  const templatesEl = root.querySelector('[data-ck-templates]');
  const form = root.querySelector('[data-ck-form]');
  const formTitle = root.querySelector('[data-ck-form-title]');
  const noticeEl = root.querySelector('[data-ck-notice]');
  const listEl = root.querySelector('[data-ck-list]');

  function persist(msg) {
    writeMem(MEM_KEYS.knowledge, entries);
    noticeText = msg;
    noticeEl.textContent = msg;
  }

  function openForm(entry) {
    editingId = entry ? entry.id : null;
    formTitle.textContent = entry ? 'Edit company knowledge' : 'Add company knowledge';
    form.elements.title.value = entry?.title || '';
    form.elements.category.value = entry?.category || 'Custom';
    form.elements.source.value = entry?.source || 'Custom';
    form.elements.tags.value = entry?.tags?.join(', ') || '';
    form.elements.content.value = entry?.content || '';
    form.hidden = false;
    templatesEl.hidden = true;
    form.elements.title.focus();
  }

  function draw() {
    filtersEl.innerHTML = categories.map(cat => {
      const count = cat === 'All' ? entries.length : entries.filter(e => e.category === cat).length;
      return `<button type="button" class="mem-chip" data-cat="${escapeHtml(cat)}" aria-pressed="${String(cat === activeCategory)}">${escapeHtml(cat)} <span class="tabular-nums" style="color:var(--muted-light)">${count}</span></button>`;
    }).join('');

    const q = query.trim().toLowerCase();
    const visible = entries.filter(item => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return [item.title, item.category, item.content, ...(item.tags || [])].join(' ').toLowerCase().includes(q);
    });

    if (!visible.length) {
      listEl.innerHTML = `<div class="empty" style="grid-column:1/-1;min-height:180px"><h2>No matching knowledge</h2><p>Add custom knowledge or pick a predefined template above.</p></div>`;
      return;
    }

    listEl.innerHTML = visible.map(item => `
      <article class="ck-card ${item.active ? '' : 'is-muted'}" data-ck-id="${escapeHtml(item.id)}">
        <div class="ck-card-head">
          <div>
            <div class="ck-card-badges">
              <span class="mem-badge ${item.source === 'Predefined' ? 'mem-badge--predefined' : 'mem-badge--custom'}">${escapeHtml(item.source)}</span>
              <span class="mem-badge">${escapeHtml(item.category)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <div class="mem-actions">
            <button type="button" class="mem-btn mem-btn-sm" data-ck-edit="${escapeHtml(item.id)}">Edit</button>
            <button type="button" class="mem-btn mem-btn-sm mem-btn-ghost mem-btn-danger" data-ck-del="${escapeHtml(item.id)}" aria-label="Delete ${escapeHtml(item.title)}">×</button>
          </div>
        </div>
        <p class="ck-card-body">${escapeHtml(item.content)}</p>
        ${item.tags?.length ? `<div class="ck-tags">${item.tags.map(t => `<span class="ck-tag">#${escapeHtml(t)}</span>`).join('')}</div>` : ''}
        <div class="ck-card-foot">
          <label class="ck-switch">
            <input type="checkbox" data-ck-toggle="${escapeHtml(item.id)}" ${item.active ? 'checked' : ''}>
            <span>${item.active ? 'Active in Memory' : 'Paused'}</span>
          </label>
          <span class="mem-badge ${item.active ? 'mem-badge--active' : 'mem-badge--muted'}">${item.active ? 'Indexed' : 'Excluded'}</span>
        </div>
      </article>
    `).join('');
    noticeEl.textContent = noticeText || `${entries.filter(e => e.active).length} of ${entries.length} knowledge blocks active in Memory.`;
  }

  searchInput.addEventListener('input', () => { query = searchInput.value; draw(); });
  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    draw();
  });
  root.querySelector('[data-ck-add]').addEventListener('click', () => openForm(null));
  root.querySelector('[data-ck-toggle-templates]').addEventListener('click', () => {
    templatesEl.hidden = !templatesEl.hidden;
    if (!templatesEl.hidden) form.hidden = true;
  });
  root.querySelector('[data-ck-close-templates]').addEventListener('click', () => { templatesEl.hidden = true; });
  root.querySelectorAll('[data-ck-cancel], [data-ck-cancel-2]').forEach(btn => btn.addEventListener('click', () => { form.hidden = true; editingId = null; }));

  templatesEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-ck-tpl]');
    if (!btn) return;
    const tpl = KNOWLEDGE_TEMPLATES[Number(btn.dataset.ckTpl)];
    if (!tpl) return;
    const item = {
      id: 'ck-' + crypto.randomUUID().slice(0, 8),
      title: tpl.title,
      category: tpl.category,
      source: 'Predefined',
      active: true,
      tags: [...tpl.tags],
      content: tpl.content,
    };
    entries.unshift(item);
    templatesEl.hidden = true;
    activeCategory = 'All';
    persist(`Added predefined block “${item.title}”.`);
    draw();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = form.elements.title.value.trim();
    const content = form.elements.content.value.trim();
    if (!title || !content) return;
    const tags = form.elements.tags.value.split(',').map(s => s.trim()).filter(Boolean);
    const payload = {
      id: editingId || 'ck-' + crypto.randomUUID().slice(0, 8),
      title,
      category: form.elements.category.value,
      source: form.elements.source.value,
      active: true,
      tags,
      content,
    };
    const idx = entries.findIndex(item => item.id === payload.id);
    if (idx === -1) entries.unshift(payload);
    else entries[idx] = { ...entries[idx], ...payload };
    form.hidden = true;
    editingId = null;
    persist(idx === -1 ? `Saved “${title}” to Company Knowledge.` : `Updated “${title}”.`);
    draw();
  });

  listEl.addEventListener('click', e => {
    const editBtn = e.target.closest('[data-ck-edit]');
    if (editBtn) {
      const target = entries.find(i => i.id === editBtn.dataset.ckEdit);
      if (target) openForm(target);
      return;
    }
    const delBtn = e.target.closest('[data-ck-del]');
    if (delBtn) {
      const id = delBtn.dataset.ckDel;
      entries = entries.filter(i => i.id !== id);
      persist('Removed knowledge block.');
      draw();
    }
  });

  listEl.addEventListener('change', e => {
    const toggle = e.target.closest('[data-ck-toggle]');
    if (!toggle) return;
    const item = entries.find(i => i.id === toggle.dataset.ckToggle);
    if (!item) return;
    item.active = toggle.checked;
    persist(item.active ? `Activated “${item.title}” in Memory.` : `Paused “${item.title}”.`);
    draw();
  });

  draw();
}

/* ================================================================
   3. CONTEXTO — Recent Saved Items Feed (#contexto)
   ================================================================ */

function renderContexto(root) {
  let items = getContexto();
  const collections = getCollections();
  let activeCollection = 'all';
  let query = '';
  let noticeText = '';

  const colMap = () => Object.fromEntries(collections.map(c => [c.id, c]));

  root.innerHTML = `${memorySubnavHtml('contexto')}
    <div class="mem-topbar">
      <div class="mem-search-wrap">
        ${searchIconSvg()}
        <input type="search" class="mem-search" data-ctx-search placeholder="Search your saved items…">
      </div>
      <div class="mem-actions">
        <a class="mem-btn" href="#collections">Browse Collections ↗</a>
        <button type="button" class="mem-btn mem-btn-primary" data-ctx-add>＋ Save item</button>
      </div>
    </div>
    <div class="mem-filters" data-ctx-filters role="group" aria-label="Filter Contexto by collection"></div>
    <form class="mem-form-card" data-ctx-form hidden>
      <div class="mem-form-header">
        <h3>Save to Contexto</h3>
        <button type="button" class="mem-btn mem-btn-sm" data-ctx-cancel>Cancel</button>
      </div>
      <div class="mem-form-grid">
        <label class="mem-field">Title<input name="title" maxlength="120" required placeholder="e.g. Pricing page tear-down notes"></label>
        <label class="mem-field">Collection
          <select name="collectionId">${collections.map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}</select>
        </label>
        <label class="mem-field">Source<input name="source" maxlength="50" placeholder="e.g. LinkedIn, Notion, Telegram, PDF" value="Web"></label>
        <label class="mem-field">Link or path (optional)<input name="url" maxlength="200" placeholder="https://…"></label>
        <label class="mem-field full">Notes / excerpt<textarea name="snippet" rows="3" maxlength="500" required placeholder="Key insight, quote, or summary to remember…"></textarea></label>
      </div>
      <div class="mem-form-footer">
        <button type="button" class="mem-btn" data-ctx-cancel-2>Cancel</button>
        <button type="submit" class="mem-btn mem-btn-primary">Save to Contexto</button>
      </div>
    </form>
    <p class="mem-notice" data-ctx-notice role="status"></p>
    <div class="ctx-list" data-ctx-list></div>`;

  const searchInput = root.querySelector('[data-ctx-search]');
  const filtersEl = root.querySelector('[data-ctx-filters]');
  const form = root.querySelector('[data-ctx-form]');
  const noticeEl = root.querySelector('[data-ctx-notice]');
  const listEl = root.querySelector('[data-ctx-list]');

  function persist(msg) {
    writeMem(MEM_KEYS.contexto, items);
    noticeText = msg;
    noticeEl.textContent = msg;
  }

  function draw() {
    const map = colMap();
    const filterTabs = [{ id: 'all', name: 'All recent' }, ...collections];
    filtersEl.innerHTML = filterTabs.map(col => {
      const count = col.id === 'all' ? items.length : items.filter(i => i.collectionId === col.id).length;
      return `<button type="button" class="mem-chip" data-col="${escapeHtml(col.id)}" aria-pressed="${String(col.id === activeCollection)}">${escapeHtml(col.name)} <span class="tabular-nums" style="color:var(--muted-light)">${count}</span></button>`;
    }).join('');

    const q = query.trim().toLowerCase();
    const sorted = [...items].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    const visible = sorted.filter(item => {
      if (activeCollection !== 'all' && item.collectionId !== activeCollection) return false;
      if (!q) return true;
      return [item.title, item.snippet, item.source, item.url, map[item.collectionId]?.name].join(' ').toLowerCase().includes(q);
    });

    if (!visible.length) {
      listEl.innerHTML = `<div class="empty" style="min-height:180px"><h2>No saved items found</h2><p>Capture a new link, quote, screenshot note, or file using “Save item”.</p></div>`;
      return;
    }

    listEl.innerHTML = visible.map(item => {
      const col = map[item.collectionId] || { name: 'Saved', color: 'slate', glyph: '✦' };
      return `<article class="ctx-item">
        <span class="ctx-format-pill ctx-format-pill--${escapeHtml(col.color)}" aria-hidden="true">${folderGlyphHtml(col.glyph)}</span>
        <div class="ctx-body">
          <div class="ctx-title-row">
            <strong>${escapeHtml(item.title)}</strong>
            ${item.pinned ? '<span class="mem-badge mem-badge--active">Pinned</span>' : ''}
            <span class="mem-badge">${escapeHtml(col.name)}</span>
          </div>
          <p class="ctx-snippet">${escapeHtml(item.snippet)}</p>
          <div class="ctx-meta">
            <span>${escapeHtml(item.source)}</span>
            <span>·</span>
            <span>${escapeHtml(item.savedAt)}</span>
            ${item.url ? `<span>·</span><span>${escapeHtml(item.url)}</span>` : ''}
          </div>
        </div>
        <div class="ctx-item-actions">
          <button type="button" class="mem-btn mem-btn-sm" data-ctx-pin="${escapeHtml(item.id)}">${item.pinned ? 'Unpin' : 'Pin'}</button>
          <button type="button" class="mem-btn mem-btn-sm mem-btn-ghost mem-btn-danger" data-ctx-del="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.title)}">×</button>
        </div>
      </article>`;
    }).join('');
    noticeEl.textContent = noticeText || `${visible.length} recent saved ${visible.length === 1 ? 'item' : 'items'} in Contexto.`;
  }

  searchInput.addEventListener('input', () => { query = searchInput.value; draw(); });
  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-col]');
    if (!btn) return;
    activeCollection = btn.dataset.col;
    draw();
  });
  root.querySelector('[data-ctx-add]').addEventListener('click', () => {
    form.hidden = !form.hidden;
    if (!form.hidden) form.elements.title.focus();
  });
  root.querySelectorAll('[data-ctx-cancel], [data-ctx-cancel-2]').forEach(b => b.addEventListener('click', () => { form.hidden = true; }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = form.elements.title.value.trim();
    const snippet = form.elements.snippet.value.trim();
    if (!title || !snippet) return;
    items.unshift({
      id: 'ctx-' + crypto.randomUUID().slice(0, 8),
      title,
      collectionId: form.elements.collectionId.value,
      source: form.elements.source.value.trim() || 'Saved',
      url: form.elements.url.value.trim(),
      snippet,
      savedAt: 'Just now',
      pinned: false,
    });
    form.reset();
    form.hidden = true;
    persist(`Saved “${title}” to Contexto.`);
    draw();
  });

  listEl.addEventListener('click', e => {
    const pinBtn = e.target.closest('[data-ctx-pin]');
    if (pinBtn) {
      const target = items.find(i => i.id === pinBtn.dataset.ctxPin);
      if (target) {
        target.pinned = !target.pinned;
        persist(target.pinned ? `Pinned “${target.title}”.` : `Unpinned “${target.title}”.`);
        draw();
      }
      return;
    }
    const delBtn = e.target.closest('[data-ctx-del]');
    if (delBtn) {
      items = items.filter(i => i.id !== delBtn.dataset.ctxDel);
      persist('Removed item from Contexto.');
      draw();
    }
  });

  draw();
}

/* ================================================================
   4. COLLECTIONS — Layered Pastel Folder Cards (#collections)
   ================================================================ */

function renderCollections(root) {
  let collections = getCollections();
  let items = getContexto();
  let selectedId = null;
  let query = '';
  let noticeText = '';

  const palette = [
    { id: 'pink', hex: '#ff96be', label: 'Pink' },
    { id: 'peach', hex: '#ffb07b', label: 'Peach' },
    { id: 'blue', hex: '#7eb7ff', label: 'Sky Blue' },
    { id: 'mint', hex: '#71e3a4', label: 'Mint' },
    { id: 'lavender', hex: '#ba8fff', label: 'Lavender' },
    { id: 'slate', hex: '#9db0c6', label: 'Slate' },
  ];

  root.innerHTML = `${memorySubnavHtml('collections')}
    <div class="mem-topbar">
      <div class="mem-search-wrap">
        ${searchIconSvg()}
        <input type="search" class="mem-search" data-col-search placeholder="Search your saved items…">
      </div>
      <div class="mem-actions">
        <button type="button" class="mem-btn mem-btn-primary" data-col-new>＋ New collection</button>
      </div>
    </div>
    <form class="mem-form-card" data-col-form hidden>
      <div class="mem-form-header">
        <h3>Create your own collection</h3>
        <button type="button" class="mem-btn mem-btn-sm" data-col-cancel>Cancel</button>
      </div>
      <div class="mem-form-grid">
        <label class="mem-field">Collection name<input name="name" maxlength="50" required placeholder="e.g. Competitor Teardowns"></label>
        <label class="mem-field">Badge glyph (short)<input name="glyph" maxlength="4" placeholder="e.g. ★ or DOC" value="✦"></label>
        <label class="mem-field full">Description<input name="description" maxlength="160" required placeholder="What kinds of saved items belong in this collection?"></label>
        <label class="mem-field">Preview sheet labels (comma separated)<input name="sheets" maxlength="60" placeholder="e.g. Notes, Clips" value="Notes, Clips"></label>
        <div class="mem-field">Folder color
          <div class="color-swatches">
            ${palette.map((c, idx) => `
              <label class="color-swatch-option" title="${c.label}">
                <input type="radio" name="color" value="${c.id}" ${idx === 4 ? 'checked' : ''}>
                <span class="color-swatch-dot" style="background:${c.hex}"></span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="mem-form-footer">
        <button type="button" class="mem-btn" data-col-cancel-2>Cancel</button>
        <button type="submit" class="mem-btn mem-btn-primary">Create collection</button>
      </div>
    </form>
    <p class="mem-notice" data-col-notice role="status"></p>
    <div class="collections-grid" data-col-grid></div>
    <section class="collection-detail" data-col-detail hidden></section>`;

  const searchInput = root.querySelector('[data-col-search]');
  const form = root.querySelector('[data-col-form]');
  const noticeEl = root.querySelector('[data-col-notice]');
  const gridEl = root.querySelector('[data-col-grid]');
  const detailEl = root.querySelector('[data-col-detail]');

  function persistCollections(msg) {
    writeMem(MEM_KEYS.collections, collections);
    noticeText = msg;
    noticeEl.textContent = msg;
  }

  function drawDetail() {
    const col = collections.find(c => c.id === selectedId);
    if (!col) {
      detailEl.hidden = true;
      return;
    }
    const q = query.trim().toLowerCase();
    const colItems = items.filter(i => i.collectionId === col.id && (!q || [i.title, i.snippet, i.source].join(' ').toLowerCase().includes(q)));
    detailEl.hidden = false;
    detailEl.innerHTML = `
      <div class="collection-detail-head">
        <div>
          <h3>${escapeHtml(col.name)}</h3>
          <p>${escapeHtml(col.description)}</p>
        </div>
        <div class="mem-actions">
          <button type="button" class="mem-btn mem-btn-sm mem-btn-primary" data-col-quick-add>＋ Add item</button>
          ${col.builtin ? '' : `<button type="button" class="mem-btn mem-btn-sm mem-btn-danger" data-col-delete="${escapeHtml(col.id)}">Delete collection</button>`}
          <button type="button" class="mem-btn mem-btn-sm" data-col-close-detail>Close</button>
        </div>
      </div>
      <form class="mem-form-card" data-col-item-form hidden style="margin-bottom:14px">
        <div class="mem-form-grid">
          <label class="mem-field">Title<input name="title" maxlength="100" required placeholder="Saved item title"></label>
          <label class="mem-field">Source<input name="source" maxlength="40" value="${escapeHtml(col.sheets?.[0] || 'Saved')}"></label>
          <label class="mem-field full">Notes / excerpt<input name="snippet" maxlength="300" required placeholder="Short summary or quote…"></label>
        </div>
        <div class="mem-form-footer">
          <button type="button" class="mem-btn mem-btn-sm" data-col-item-cancel>Cancel</button>
          <button type="submit" class="mem-btn mem-btn-sm mem-btn-primary">Save into ${escapeHtml(col.name)}</button>
        </div>
      </form>
      <div class="ctx-list">
        ${colItems.length ? colItems.map(item => `
          <article class="ctx-item">
            <span class="ctx-format-pill ctx-format-pill--${escapeHtml(col.color)}" aria-hidden="true">${folderGlyphHtml(col.glyph)}</span>
            <div class="ctx-body">
              <div class="ctx-title-row"><strong>${escapeHtml(item.title)}</strong></div>
              <p class="ctx-snippet">${escapeHtml(item.snippet)}</p>
              <div class="ctx-meta"><span>${escapeHtml(item.source)}</span><span>·</span><span>${escapeHtml(item.savedAt)}</span></div>
            </div>
          </article>
        `).join('') : `<p class="mem-notice" style="margin:6px 0">No items inside ${escapeHtml(col.name)} yet. Click “＋ Add item” to save one.</p>`}
      </div>`;

    const itemForm = detailEl.querySelector('[data-col-item-form]');
    detailEl.querySelector('[data-col-quick-add]').addEventListener('click', () => {
      itemForm.hidden = !itemForm.hidden;
      if (!itemForm.hidden) itemForm.elements.title.focus();
    });
    detailEl.querySelector('[data-col-item-cancel]')?.addEventListener('click', () => { itemForm.hidden = true; });
    detailEl.querySelector('[data-col-close-detail]').addEventListener('click', () => { selectedId = null; draw(); });
    detailEl.querySelector('[data-col-delete]')?.addEventListener('click', () => {
      collections = collections.filter(c => c.id !== col.id);
      selectedId = null;
      persistCollections(`Deleted collection “${col.name}”.`);
      draw();
    });
    itemForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = itemForm.elements.title.value.trim();
      const snippet = itemForm.elements.snippet.value.trim();
      if (!title || !snippet) return;
      items.unshift({
        id: 'ctx-' + crypto.randomUUID().slice(0, 8),
        title,
        collectionId: col.id,
        source: itemForm.elements.source.value.trim() || col.name,
        url: '',
        snippet,
        savedAt: 'Just now',
        pinned: false,
      });
      writeMem(MEM_KEYS.contexto, items);
      noticeText = `Added “${title}” to ${col.name}.`;
      draw();
    });
  }

  function draw() {
    const q = query.trim().toLowerCase();
    const visibleCols = collections.filter(col => {
      if (!q) return true;
      const hasMatchingItem = items.some(i => i.collectionId === col.id && [i.title, i.snippet, i.source].join(' ').toLowerCase().includes(q));
      return hasMatchingItem || col.name.toLowerCase().includes(q) || col.description.toLowerCase().includes(q);
    });

    gridEl.innerHTML = visibleCols.map(col => {
      const count = items.filter(i => i.collectionId === col.id).length;
      const sheet1 = col.sheets?.[0] || col.name;
      const sheet2 = col.sheets?.[1] || 'Saved';
      return `<button type="button" class="folder-card folder-card--${escapeHtml(col.color)} ${col.id === selectedId ? 'is-selected' : ''}" data-open-col="${escapeHtml(col.id)}">
        <div class="folder-sheets" aria-hidden="true">
          <div class="folder-sheet folder-sheet-1"><span>${escapeHtml(sheet1)}</span><i></i><i></i><i></i></div>
          <div class="folder-sheet folder-sheet-2"><span>${escapeHtml(sheet2)}</span><i></i><i></i><i></i></div>
          <div class="folder-sheet folder-sheet-3"><span></span><i></i><i></i></div>
        </div>
        <div class="folder-pocket">
          <span class="folder-glyph" aria-hidden="true">${folderGlyphHtml(col.glyph)}</span>
          <div class="folder-pocket-head">
            <strong>${escapeHtml(col.name)}</strong>
            <span class="folder-count">${count}</span>
          </div>
          <p>${escapeHtml(col.description)}</p>
        </div>
      </button>`;
    }).join('') + `
      <button type="button" class="folder-create-card" data-col-new-inline>
        <span class="folder-create-icon" aria-hidden="true">＋</span>
        <strong>Create collection</strong>
        <span>Add a custom collection folder for your campaigns, research, or assets.</span>
      </button>`;

    noticeEl.textContent = noticeText || `${collections.length} collections · Click any folder to inspect or add saved items.`;
    drawDetail();
  }

  function openCreateForm() {
    form.hidden = false;
    form.elements.name.focus();
  }

  searchInput.addEventListener('input', () => { query = searchInput.value; draw(); });
  root.querySelector('[data-col-new]').addEventListener('click', openCreateForm);
  root.querySelectorAll('[data-col-cancel], [data-col-cancel-2]').forEach(b => b.addEventListener('click', () => { form.hidden = true; }));

  gridEl.addEventListener('click', e => {
    if (e.target.closest('[data-col-new-inline]')) {
      openCreateForm();
      return;
    }
    const card = e.target.closest('[data-open-col]');
    if (!card) return;
    selectedId = card.dataset.openCol === selectedId ? null : card.dataset.openCol;
    draw();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const description = form.elements.description.value.trim();
    if (!name || !description) return;
    const sheets = form.elements.sheets.value.split(',').map(s => s.trim()).filter(Boolean);
    const created = {
      id: 'col-' + crypto.randomUUID().slice(0, 8),
      name,
      description,
      color: form.elements.color.value || 'lavender',
      sheets: sheets.length >= 2 ? sheets.slice(0, 2) : [sheets[0] || name, 'Saved'],
      glyph: form.elements.glyph.value.trim() || '✦',
      builtin: false,
    };
    collections.push(created);
    selectedId = created.id;
    form.reset();
    form.hidden = true;
    persistCollections(`Created collection “${name}”.`);
    draw();
  });

  draw();
}

/* ================================================================
   5. BRAIN — Interactive Visual Mind Map (#brain)
   ================================================================ */

function renderBrain(root) {
  let graph = getBrain();
  let selectedId = graph.nodes[0]?.id || 'root';
  let linking = false;
  let linkSource = null;
  let zoom = 1;

  const nodeColors = ['#f2bc79', '#a99af4', '#83ceac', '#85b6f9', '#eca5c4', '#111111'];

  root.innerHTML = `${memorySubnavHtml('brain')}
    <section class="brain-surface">
      <header class="brain-toolbar">
        <div class="brain-toolbar-left">
          <strong>Memory Mind Map</strong>
          <span class="brain-stats" data-brain-stats></span>
        </div>
        <div class="mem-actions">
          <button type="button" class="mem-btn mem-btn-sm" data-brain-zoom="-0.1" aria-label="Zoom out">−</button>
          <button type="button" class="mem-btn mem-btn-sm tabular-nums" data-brain-zoom="reset">100%</button>
          <button type="button" class="mem-btn mem-btn-sm" data-brain-zoom="0.1" aria-label="Zoom in">＋</button>
          <button type="button" class="mem-btn mem-btn-sm" data-brain-link aria-pressed="false">↝ Link nodes</button>
          <button type="button" class="mem-btn mem-btn-sm mem-btn-primary" data-brain-add>＋ Add node</button>
        </div>
      </header>
      <div class="canvas-help" data-brain-help role="status">Drag nodes to arrange your visual memory board, or select any node to inspect and edit it.</div>
      <div class="brain-workspace">
        <div class="brain-viewport">
          <div class="brain-stage" data-brain-stage>
            <svg class="brain-edges" data-brain-edges viewBox="0 0 740 520" aria-hidden="true"></svg>
          </div>
        </div>
        <aside class="brain-inspector" data-brain-inspector aria-label="Selected node details"></aside>
      </div>
    </section>`;

  const statsEl = root.querySelector('[data-brain-stats]');
  const helpEl = root.querySelector('[data-brain-help]');
  const stage = root.querySelector('[data-brain-stage]');
  const edgesSvg = root.querySelector('[data-brain-edges]');
  const inspector = root.querySelector('[data-brain-inspector]');
  const linkBtn = root.querySelector('[data-brain-link]');
  const zoomLabel = root.querySelector('[data-brain-zoom="reset"]');

  function persist(msg) {
    writeMem(MEM_KEYS.brain, graph);
    if (msg) helpEl.textContent = msg;
    statsEl.textContent = `${graph.nodes.length} nodes · ${graph.edges.length} connections`;
  }

  function renderEdges() {
    const byId = Object.fromEntries(graph.nodes.map(n => [n.id, n]));
    edgesSvg.innerHTML = graph.edges.map(([aId, bId]) => {
      const a = byId[aId], b = byId[bId];
      if (!a || !b) return '';
      const mx = (a.x + b.x) / 2;
      const highlighted = aId === selectedId || bId === selectedId;
      return `<path class="brain-edge-path ${highlighted ? 'is-highlighted' : ''}" d="M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}"/>`;
    }).join('');
  }

  function renderInspector() {
    const node = graph.nodes.find(n => n.id === selectedId);
    if (!node) return;
    const connected = graph.edges
      .filter(e => e.includes(node.id))
      .map(e => graph.nodes.find(n => n.id === (e[0] === node.id ? e[1] : e[0])))
      .filter(Boolean);

    inspector.innerHTML = `
      <div>
        <h3>Node inspector</h3>
        <p class="brain-inspector-sub">Edit this node or add child branches directly on the board.</p>
      </div>
      <form data-node-edit class="mem-field" style="gap:10px">
        <label class="mem-field">Title<input name="title" maxlength="60" required value="${escapeHtml(node.title)}"></label>
        <label class="mem-field">Cluster label<input name="kind" maxlength="24" value="${escapeHtml(node.kind || 'Concept')}"></label>
        <label class="mem-field">Notes<textarea name="notes" rows="4" maxlength="400">${escapeHtml(node.notes || '')}</textarea></label>
        <div class="mem-field">Accent color
          <div class="color-swatches">
            ${nodeColors.map(hex => `
              <label class="color-swatch-option">
                <input type="radio" name="color" value="${hex}" ${node.color === hex ? 'checked' : ''}>
                <span class="color-swatch-dot" style="background:${hex};width:20px;height:20px"></span>
              </label>
            `).join('')}
          </div>
        </div>
        <div class="mem-actions" style="justify-content:space-between;margin-top:4px">
          <button type="submit" class="mem-btn mem-btn-sm mem-btn-primary">Update node</button>
          ${node.root ? '' : '<button type="button" class="mem-btn mem-btn-sm mem-btn-danger" data-delete-node>Delete</button>'}
        </div>
      </form>
      <div>
        <span class="mcp-copy-label">Connected to (${connected.length})</span>
        <div class="brain-links-list">
          ${connected.length ? connected.map(c => `<span class="brain-link-chip">${escapeHtml(c.title)}</span>`).join('') : '<span class="brain-inspector-sub">No connections yet.</span>'}
        </div>
      </div>`;

    inspector.querySelector('[data-node-edit]').addEventListener('submit', e => {
      e.preventDefault();
      const form = e.target;
      node.title = form.elements.title.value.trim() || node.title;
      node.kind = form.elements.kind.value.trim() || 'Concept';
      node.notes = form.elements.notes.value.trim();
      node.color = form.elements.color.value || node.color;
      persist(`Updated node “${node.title}”.`);
      renderBoard();
    });

    inspector.querySelector('[data-delete-node]')?.addEventListener('click', () => {
      graph.nodes = graph.nodes.filter(n => n.id !== node.id);
      graph.edges = graph.edges.filter(e => !e.includes(node.id));
      selectedId = graph.nodes[0]?.id || 'root';
      persist(`Deleted node “${node.title}”.`);
      renderBoard();
    });
  }

  function renderBoard() {
    stage.querySelectorAll('.brain-node').forEach(el => el.remove());
    for (const node of graph.nodes) {
      const el = document.createElement('div');
      el.className = `brain-node ${node.root ? 'is-root' : ''} ${node.id === selectedId ? 'is-selected' : ''}`;
      el.style.left = node.x + 'px';
      el.style.top = node.y + 'px';
      el.setAttribute('tabindex', '0');
      el.innerHTML = `<div class="brain-node-head"><span class="brain-node-dot" style="background:${node.root ? '#85b6f9' : escapeHtml(node.color)}"></span><span class="brain-node-kind">${escapeHtml(node.kind || 'Concept')}</span></div><strong class="brain-node-title">${escapeHtml(node.title)}</strong>`;

      let drag = null;
      let moved = false;

      el.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        el.setPointerCapture(e.pointerId);
        drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, origX: node.x, origY: node.y };
        moved = false;
      });

      el.addEventListener('pointermove', e => {
        if (!drag || drag.id !== e.pointerId) return;
        const dx = (e.clientX - drag.startX) / zoom;
        const dy = (e.clientY - drag.startY) / zoom;
        if (Math.hypot(dx, dy) > 3) moved = true;
        node.x = Math.min(670, Math.max(60, Math.round(drag.origX + dx)));
        node.y = Math.min(480, Math.max(40, Math.round(drag.origY + dy)));
        el.style.left = node.x + 'px';
        el.style.top = node.y + 'px';
        renderEdges();
      });

      el.addEventListener('pointerup', () => {
        if (!drag) return;
        drag = null;
        if (moved) {
          persist(`Moved “${node.title}”.`);
          return;
        }
        if (linking) {
          if (!linkSource) {
            linkSource = node.id;
            helpEl.textContent = `Linking from “${node.title}” — select another node.`;
          } else if (linkSource !== node.id) {
            const exists = graph.edges.some(edge => edge.includes(linkSource) && edge.includes(node.id));
            if (!exists) graph.edges.push([linkSource, node.id]);
            linking = false;
            linkSource = null;
            linkBtn.setAttribute('aria-pressed', 'false');
            persist(exists ? 'These nodes are already linked.' : 'Nodes connected on Brain.');
          }
        }
        selectedId = node.id;
        renderBoard();
      });

      stage.append(el);
    }
    stage.style.transform = `scale(${zoom})`;
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    statsEl.textContent = `${graph.nodes.length} nodes · ${graph.edges.length} connections`;
    renderEdges();
    renderInspector();
  }

  root.querySelectorAll('[data-brain-zoom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.brainZoom;
      zoom = val === 'reset' ? 1 : Math.min(1.4, Math.max(0.7, +(zoom + Number(val)).toFixed(2)));
      stage.style.transform = `scale(${zoom})`;
      zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    });
  });

  linkBtn.addEventListener('click', () => {
    linking = !linking;
    linkSource = null;
    linkBtn.setAttribute('aria-pressed', String(linking));
    helpEl.textContent = linking ? 'Select two nodes on the board to connect them.' : 'Link mode cancelled.';
  });

  root.querySelector('[data-brain-add]').addEventListener('click', () => {
    const parent = graph.nodes.find(n => n.id === selectedId) || graph.nodes[0];
    const angle = (graph.nodes.length * 1.15) % (Math.PI * 2);
    const nx = Math.min(660, Math.max(80, Math.round(parent.x + Math.cos(angle) * 125)));
    const ny = Math.min(465, Math.max(55, Math.round(parent.y + Math.sin(angle) * 105)));
    const created = {
      id: 'n-' + crypto.randomUUID().slice(0, 6),
      title: 'New insight ' + (graph.nodes.length + 1),
      kind: 'Concept',
      color: nodeColors[graph.nodes.length % (nodeColors.length - 1)],
      x: nx,
      y: ny,
      notes: 'Connected to ' + parent.title + '. Edit details in the inspector.',
    };
    graph.nodes.push(created);
    graph.edges.push([parent.id, created.id]);
    selectedId = created.id;
    persist(`Added node linked to “${parent.title}”.`);
    renderBoard();
  });

  renderBoard();
}

/* ================================================================
   6. CONNECTORS (#connectors)
   ================================================================ */

function renderConnectors(root) {
  let connectors = getConnectors();
  const collections = getCollections();
  const categories = ['All', 'Messaging', 'Knowledge & Docs', 'Social & Web', 'CRM & Files'];
  let activeCategory = 'All';
  let query = '';
  let expandedId = null;
  let noticeText = '';

  root.innerHTML = `${memorySubnavHtml('connectors')}
    <div class="mem-topbar">
      <div class="mem-search-wrap">
        ${searchIconSvg()}
        <input type="search" class="mem-search" data-conn-search placeholder="Search connectors (Telegram, Google Drive, Notion…)">
      </div>
      <div class="mem-actions">
        <button type="button" class="mem-btn mem-btn-primary" data-conn-add>＋ Custom source</button>
      </div>
    </div>
    <div class="mem-filters" data-conn-filters role="group" aria-label="Filter connectors"></div>
    <form class="mem-form-card" data-conn-form hidden>
      <div class="mem-form-header">
        <h3>Add custom connector / webhook</h3>
        <button type="button" class="mem-btn mem-btn-sm" data-conn-cancel>Cancel</button>
      </div>
      <div class="mem-form-grid">
        <label class="mem-field">Source name<input name="name" maxlength="45" required placeholder="e.g. Intercom, Substack RSS, Airtable"></label>
        <label class="mem-field">Category
          <select name="category">${categories.slice(1).map(c => `<option value="${c}">${c}</option>`).join('')}</select>
        </label>
        <label class="mem-field full">What does it sync?<input name="description" maxlength="160" required placeholder="Describe what knowledge or items flow into Memory."></label>
      </div>
      <div class="mem-form-footer">
        <button type="button" class="mem-btn" data-conn-cancel-2>Cancel</button>
        <button type="submit" class="mem-btn mem-btn-primary">Add & connect</button>
      </div>
    </form>
    <p class="mem-notice" data-conn-notice role="status"></p>
    <div class="connectors-grid" data-conn-grid></div>`;

  const searchInput = root.querySelector('[data-conn-search]');
  const filtersEl = root.querySelector('[data-conn-filters]');
  const form = root.querySelector('[data-conn-form]');
  const noticeEl = root.querySelector('[data-conn-notice]');
  const gridEl = root.querySelector('[data-conn-grid]');

  function persist(msg) {
    writeMem(MEM_KEYS.connectors, connectors);
    noticeText = msg;
    noticeEl.textContent = msg;
  }

  function draw() {
    filtersEl.innerHTML = categories.map(cat => {
      const count = cat === 'All' ? connectors.length : connectors.filter(c => c.category === cat).length;
      return `<button type="button" class="mem-chip" data-conn-cat="${escapeHtml(cat)}" aria-pressed="${String(cat === activeCategory)}">${escapeHtml(cat)} <span class="tabular-nums" style="color:var(--muted-light)">${count}</span></button>`;
    }).join('');

    const q = query.trim().toLowerCase();
    const visible = connectors.filter(c => {
      if (activeCategory !== 'All' && c.category !== activeCategory) return false;
      if (!q) return true;
      return [c.name, c.category, c.description].join(' ').toLowerCase().includes(q);
    });

    gridEl.innerHTML = visible.map(conn => {
      const isOpen = expandedId === conn.id;
      return `<article class="connector-card">
        <div class="connector-top">
          <div class="connector-identity">
            <span class="connector-logo">${connectorSvg(conn.id)}</span>
            <div>
              <strong>${escapeHtml(conn.name)}</strong>
              <small>${escapeHtml(conn.category)}</small>
            </div>
          </div>
          <span class="status-pill">
            <span class="status-dot ${conn.connected ? 'status-dot--green' : 'status-dot--dark'}" style="${conn.connected ? '' : 'opacity:0.25'}" aria-hidden="true"></span>
            ${conn.connected ? 'Connected' : 'Available'}
          </span>
        </div>
        <p class="connector-desc">${escapeHtml(conn.description)}</p>
        <div class="connector-foot">
          <span class="connector-sync-info">${escapeHtml(conn.lastSync)}${conn.connected ? ` · ${conn.itemCount} items` : ''}</span>
          <div class="mem-actions">
            ${conn.connected ? `<button type="button" class="mem-btn mem-btn-sm" data-conn-sync="${escapeHtml(conn.id)}">Sync now</button>` : ''}
            <button type="button" class="mem-btn mem-btn-sm" data-conn-config="${escapeHtml(conn.id)}">${isOpen ? 'Done' : 'Configure'}</button>
            <button type="button" class="mem-btn mem-btn-sm ${conn.connected ? '' : 'mem-btn-primary'}" data-conn-toggle="${escapeHtml(conn.id)}">${conn.connected ? 'Disconnect' : 'Connect'}</button>
          </div>
        </div>
        ${isOpen ? `
          <div class="connector-config">
            <div class="connector-config-row">
              <label class="mem-field">Sync cadence
                <select data-conn-cadence="${escapeHtml(conn.id)}">
                  ${['Real-time', 'Hourly', 'Daily', 'Manual'].map(mode => `<option value="${mode}" ${conn.syncMode === mode ? 'selected' : ''}>${mode}</option>`).join('')}
                </select>
              </label>
              <label class="mem-field">Destination collection
                <select data-conn-target="${escapeHtml(conn.id)}">
                  ${collections.map(c => `<option value="${escapeHtml(c.id)}" ${conn.targetCollection === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                </select>
              </label>
            </div>
            <label class="ck-switch">
              <input type="checkbox" data-conn-brain="${escapeHtml(conn.id)}" ${conn.indexBrain ? 'checked' : ''}>
              <span>Auto-link synced items into Brain mind map</span>
            </label>
          </div>
        ` : ''}
      </article>`;
    }).join('');

    const connectedCount = connectors.filter(c => c.connected).length;
    noticeEl.textContent = noticeText || `${connectedCount} connected · ${connectors.length - connectedCount} ready to connect into Memory.`;
  }

  searchInput.addEventListener('input', () => { query = searchInput.value; draw(); });
  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-conn-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.connCat;
    draw();
  });
  root.querySelector('[data-conn-add]').addEventListener('click', () => {
    form.hidden = !form.hidden;
    if (!form.hidden) form.elements.name.focus();
  });
  root.querySelectorAll('[data-conn-cancel], [data-conn-cancel-2]').forEach(b => b.addEventListener('click', () => { form.hidden = true; }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const description = form.elements.description.value.trim();
    if (!name || !description) return;
    connectors.unshift({
      id: 'custom-' + crypto.randomUUID().slice(0, 6),
      name,
      category: form.elements.category.value,
      description,
      connected: true,
      syncMode: 'Real-time',
      targetCollection: 'imported-folders',
      indexBrain: true,
      lastSync: 'Synced just now',
      itemCount: 1,
    });
    form.reset();
    form.hidden = true;
    persist(`Connected custom source “${name}”.`);
    draw();
  });

  gridEl.addEventListener('click', e => {
    const toggleBtn = e.target.closest('[data-conn-toggle]');
    if (toggleBtn) {
      const conn = connectors.find(c => c.id === toggleBtn.dataset.connToggle);
      if (!conn) return;
      conn.connected = !conn.connected;
      conn.lastSync = conn.connected ? 'Synced just now' : 'Not connected';
      if (conn.connected && conn.itemCount === 0) conn.itemCount = 5;
      persist(conn.connected ? `Connected ${conn.name} to coLift Memory.` : `Disconnected ${conn.name}.`);
      draw();
      return;
    }
    const syncBtn = e.target.closest('[data-conn-sync]');
    if (syncBtn) {
      const conn = connectors.find(c => c.id === syncBtn.dataset.connSync);
      if (!conn) return;
      conn.lastSync = 'Synced just now';
      conn.itemCount += 1;
      persist(`Synced latest items from ${conn.name}.`);
      draw();
      return;
    }
    const cfgBtn = e.target.closest('[data-conn-config]');
    if (cfgBtn) {
      expandedId = expandedId === cfgBtn.dataset.connConfig ? null : cfgBtn.dataset.connConfig;
      draw();
    }
  });

  gridEl.addEventListener('change', e => {
    const cadence = e.target.closest('[data-conn-cadence]');
    if (cadence) {
      const conn = connectors.find(c => c.id === cadence.dataset.connCadence);
      if (conn) { conn.syncMode = cadence.value; persist(`Updated ${conn.name} sync cadence to ${conn.syncMode}.`); }
      return;
    }
    const target = e.target.closest('[data-conn-target]');
    if (target) {
      const conn = connectors.find(c => c.id === target.dataset.connTarget);
      if (conn) { conn.targetCollection = target.value; persist(`Updated ${conn.name} destination collection.`); }
      return;
    }
    const brain = e.target.closest('[data-conn-brain]');
    if (brain) {
      const conn = connectors.find(c => c.id === brain.dataset.connBrain);
      if (conn) { conn.indexBrain = brain.checked; persist(`Updated ${conn.name} Brain indexing.`); }
    }
  });

  draw();
}

/* ================================================================
   7. MEMORY MCP (#memory-mcp)
   ================================================================ */

function renderMemoryMcp(root) {
  const mcp = getMcp();
  let activeClient = 'claude';
  let noticeText = '';

  function maskedToken(token) {
    return token.slice(0, 14) + '••••••••' + token.slice(-4);
  }

  function clientSnippet(client) {
    const config = {
      mcpServers: {
        'colift-memory': {
          url: mcp.endpoint,
          headers: {
            Authorization: `Bearer ${maskedToken(mcp.token)}`,
          },
        },
      },
    };
    if (client === 'cursor') {
      return `// .cursor/mcp.json\n` + JSON.stringify(config, null, 2);
    }
    if (client === 'windsurf') {
      return `// ~/.codeium/windsurf/mcp_config.json\n` + JSON.stringify(config, null, 2);
    }
    if (client === 'json') {
      return JSON.stringify({
        server: 'colift-memory-mcp',
        transport: 'sse',
        endpoint: mcp.endpoint,
        enabledTools: Object.entries(mcp.tools).filter(([, on]) => on).map(([id]) => id),
      }, null, 2);
    }
    return `// claude_desktop_config.json\n` + JSON.stringify(config, null, 2);
  }

  function runLocalTool(toolName, query) {
    if (!mcp.enabled) {
      return { status: 'paused', message: 'Memory MCP server is currently paused. Enable it above to accept requests.' };
    }
    if (!mcp.tools[toolName]) {
      return { status: 'forbidden', tool: toolName, message: 'This tool is disabled in Memory MCP permissions.' };
    }
    const q = (query || '').trim().toLowerCase();
    if (toolName === 'memory.get_company_knowledge') {
      const items = getKnowledge().filter(k => k.active && (!q || (k.title + ' ' + k.content).toLowerCase().includes(q)));
      return { tool: toolName, count: items.length, results: items.map(({ title, category, source, content }) => ({ title, category, source, content })) };
    }
    if (toolName === 'memory.search_contexto') {
      const items = getContexto().filter(i => !q || (i.title + ' ' + i.snippet + ' ' + i.source).toLowerCase().includes(q));
      return { tool: toolName, query: query || '*', count: items.length, results: items.slice(0, 5).map(({ title, source, savedAt, snippet }) => ({ title, source, savedAt, snippet })) };
    }
    if (toolName === 'memory.list_collections') {
      const allItems = getContexto();
      const cols = getCollections().map(c => ({ id: c.id, name: c.name, items: allItems.filter(i => i.collectionId === c.id).length }));
      return { tool: toolName, count: cols.length, collections: cols };
    }
    if (toolName === 'memory.query_brain_graph') {
      const brain = getBrain();
      const nodes = brain.nodes.filter(n => !q || (n.title + ' ' + (n.notes || '')).toLowerCase().includes(q));
      return { tool: toolName, matchedNodes: nodes.length, totalEdges: brain.edges.length, nodes: nodes.slice(0, 6).map(({ id, title, kind }) => ({ id, title, kind })) };
    }
    if (toolName === 'memory.save_item') {
      return { tool: toolName, ok: true, preview: 'Ready to accept write payloads into Contexto once connected to a live workspace backend.' };
    }
    return { tool: toolName, ok: true, connectedSources: getConnectors().filter(c => c.connected).map(c => c.name) };
  }

  function copyText(text, label) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    noticeText = `Copied ${label} to clipboard.`;
    root.querySelector('[data-mcp-notice]').textContent = noticeText;
  }

  function draw() {
    const enabledCount = Object.values(mcp.tools).filter(Boolean).length;
    root.innerHTML = `${memorySubnavHtml('memory-mcp')}
      <p class="mem-notice" data-mcp-notice role="status">${escapeHtml(noticeText || `Memory MCP exposes ${enabledCount} enabled memory tools over SSE.`)}</p>
      <div class="mcp-layout">
        <section class="mcp-card">
          <div class="mcp-card-head">
            <div>
              <h2>Memory MCP Server</h2>
              <p>Connect external AI clients directly to coLift Company Knowledge, Contexto, Collections, and Brain.</p>
            </div>
            <div class="mem-actions">
              <span class="status-pill">
                <span class="status-dot ${mcp.enabled ? 'status-dot--green' : 'status-dot--red'}" aria-hidden="true"></span>
                ${mcp.enabled ? 'Active' : 'Paused'}
              </span>
              <button type="button" class="mem-btn mem-btn-sm ${mcp.enabled ? '' : 'mem-btn-primary'}" data-mcp-toggle-server>${mcp.enabled ? 'Pause server' : 'Enable server'}</button>
            </div>
          </div>
          <div class="mcp-endpoint-grid">
            <div class="mcp-copy-box">
              <span class="mcp-copy-label">SSE Endpoint URL</span>
              <div class="mcp-copy-row">
                <code>${escapeHtml(mcp.endpoint)}</code>
                <button type="button" class="mem-btn mem-btn-sm" data-mcp-copy-endpoint>Copy</button>
              </div>
            </div>
            <div class="mcp-copy-box">
              <span class="mcp-copy-label">Memory Access Token</span>
              <div class="mcp-copy-row">
                <code>${escapeHtml(maskedToken(mcp.token))}</code>
                <div class="mem-actions">
                  <button type="button" class="mem-btn mem-btn-sm" data-mcp-copy-token>Copy</button>
                  <button type="button" class="mem-btn mem-btn-sm" data-mcp-rotate>Rotate</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="mcp-two-col">
          <section class="mcp-card mcp-col-left">
            <div class="mcp-card-head">
              <div>
                <h2>Exposed Memory Tools</h2>
                <p>Control which read, write, and sync actions external MCP clients can invoke.</p>
              </div>
              <span class="mem-badge tabular-nums">${enabledCount} / ${MCP_TOOL_DEFS.length} enabled</span>
            </div>
            <div class="mcp-tools-list">
              ${MCP_TOOL_DEFS.map(tool => `
                <div class="mcp-tool-row">
                  <div class="mcp-tool-info">
                    <div class="mcp-tool-name">
                      <code>${escapeHtml(tool.id)}</code>
                      <span class="mem-badge ${tool.scope === 'Read' ? 'mem-badge--predefined' : tool.scope === 'Write' ? 'mem-badge--custom' : ''}">${tool.scope}</span>
                    </div>
                    <p>${escapeHtml(tool.description)}</p>
                  </div>
                  <label class="ck-switch">
                    <input type="checkbox" data-mcp-tool="${escapeHtml(tool.id)}" ${mcp.tools[tool.id] ? 'checked' : ''}>
                    <span>${mcp.tools[tool.id] ? 'On' : 'Off'}</span>
                  </label>
                </div>
              `).join('')}
            </div>
          </section>

          <section class="mcp-card mcp-col-right">
            <div class="mcp-card-head">
              <div>
                <h2>Client Setup</h2>
                <p>Paste into your MCP-compatible IDE or assistant.</p>
              </div>
              <button type="button" class="mem-btn mem-btn-sm" data-mcp-copy-config>Copy config</button>
            </div>
            <div class="mem-filters" style="margin-bottom:8px">
              ${[['claude', 'Claude Desktop'], ['cursor', 'Cursor'], ['windsurf', 'Windsurf'], ['json', 'Manifest']].map(([id, label]) =>
                `<button type="button" class="mem-chip" data-mcp-client="${id}" aria-pressed="${String(id === activeClient)}">${label}</button>`
              ).join('')}
            </div>
            <pre class="mcp-code-block">${escapeHtml(clientSnippet(activeClient))}</pre>
          </section>
        </div>

        <section class="mcp-card">
          <div class="mcp-card-head">
            <div>
              <h2>Live Memory Tool Tester</h2>
              <p>Run a local preview query against your current coLift Memory data.</p>
            </div>
          </div>
          <form class="mcp-runner" data-mcp-runner>
            <div class="mcp-runner-row">
              <select name="tool">
                ${MCP_TOOL_DEFS.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.id)}</option>`).join('')}
              </select>
              <input name="query" placeholder="Optional filter query (e.g. ICP, Notion, pricing)…">
              <button type="submit" class="mem-btn mem-btn-primary">Run test</button>
            </div>
            <pre class="mcp-output" data-mcp-output>${escapeHtml(JSON.stringify(runLocalTool('memory.get_company_knowledge', ''), null, 2))}</pre>
          </form>
        </section>
      </div>`;

    root.querySelector('[data-mcp-toggle-server]').addEventListener('click', () => {
      mcp.enabled = !mcp.enabled;
      writeMem(MEM_KEYS.mcp, mcp);
      noticeText = mcp.enabled ? 'Memory MCP server enabled.' : 'Memory MCP server paused.';
      draw();
    });

    root.querySelector('[data-mcp-copy-endpoint]').addEventListener('click', () => copyText(mcp.endpoint, 'endpoint URL'));
    root.querySelector('[data-mcp-copy-token]').addEventListener('click', () => copyText(mcp.token, 'access token'));
    root.querySelector('[data-mcp-copy-config]').addEventListener('click', () => copyText(clientSnippet(activeClient), 'MCP client config'));

    root.querySelector('[data-mcp-rotate]').addEventListener('click', () => {
      mcp.token = 'clft_mcp_live_' + crypto.randomUUID().replace(/-/g, '').slice(0, 16);
      writeMem(MEM_KEYS.mcp, mcp);
      noticeText = 'Rotated Memory MCP access token.';
      draw();
    });

    root.querySelectorAll('[data-mcp-tool]').forEach(input => {
      input.addEventListener('change', () => {
        mcp.tools[input.dataset.mcpTool] = input.checked;
        writeMem(MEM_KEYS.mcp, mcp);
        noticeText = `${input.checked ? 'Enabled' : 'Disabled'} ${input.dataset.mcpTool}.`;
        draw();
      });
    });

    root.querySelectorAll('[data-mcp-client]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeClient = btn.dataset.mcpClient;
        draw();
      });
    });

    const runner = root.querySelector('[data-mcp-runner]');
    const output = root.querySelector('[data-mcp-output]');
    runner.elements.tool.value = 'memory.get_company_knowledge';
    runner.addEventListener('submit', e => {
      e.preventDefault();
      const result = runLocalTool(runner.elements.tool.value, runner.elements.query.value);
      output.textContent = JSON.stringify(result, null, 2);
    });
  }

  draw();
}
