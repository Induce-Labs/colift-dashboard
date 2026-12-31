/* ================================================================
   CoLift — Experimental Layer Data, Templates & Jarvis Graph Engine
   ================================================================ */

const EXP_STORAGE_KEY = 'colift-experimental-layer-v1';
const EXP_THEME_KEY = 'colift-experimental-theme';
const __expMemFallback = new Map();

function expUid() {
  if (typeof coliftUid === 'function') return coliftUid();
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint8Array(16);
      crypto.getRandomValues(buf);
      buf[6] = (buf[6] & 0x0f) | 0x40;
      buf[8] = (buf[8] & 0x3f) | 0x80;
      const hex = Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
  } catch {}
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function expStorageGet(key) {
  if (typeof coliftStorageGet === 'function') return coliftStorageGet(key);
  try {
    const v = localStorage.getItem(key);
    if (v !== null) return v;
  } catch {}
  return __expMemFallback.has(key) ? __expMemFallback.get(key) : null;
}

function expStorageSet(key, value) {
  if (typeof coliftStorageSet === 'function') return coliftStorageSet(key, value);
  __expMemFallback.set(key, value);
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

const EXP_OUTPUT_TYPES = [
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

const EXP_SOCIAL_PLATFORMS = {
  YouTube: { color: '#ef4444', metrics: '142K views · 6.2K likes · 4.8% ER', defaultUrl: 'https://youtube.com/watch?v=saas-growth-teardown', hook: '“We cut onboarding time from 14 minutes to 42 seconds by replacing forms with a live sandbox.”' },
  LinkedIn: { color: '#0a66c2', metrics: '48.2K impressions · 912 likes · 5.4% ER', defaultUrl: 'https://linkedin.com/posts/gtm-playbook', hook: '“Stop pitching features in cold DMs. Trigger outreach off the exact workflow friction they already posted about.”' },
  Instagram: { color: '#e1306c', metrics: '63.4K plays · 4.1K saves · 6.8% ER', defaultUrl: 'https://instagram.com/p/visual-hook-carousel', hook: '“3-slide visual teardown showing why clean above-the-fold proof converts 2.1× better.”' },
  X: { color: '#18181b', metrics: '89.1K views · 1.4K bookmarks · 3.9% ER', defaultUrl: 'https://x.com/growth-signals/status/1982', hook: '“Thread: How lean B2B teams use shared context + AI agents to ship 6 landing tests a week.”' },
  Reddit: { color: '#ff4500', metrics: '348 upvotes · 94 comments', defaultUrl: 'https://reddit.com/r/SaaS/comments/onboarding', hook: '“Buyers in r/SaaS consistently complain about booking a 30-min call just to see pricing or UI.”' },
  TikTok: { color: '#00b4d8', metrics: '118K views · 8.3K likes · 7.1% ER', defaultUrl: 'https://tiktok.com/@saasdesign/video/771', hook: '“60-second teardown of a high-converting hero rewrite before vs after.”' },
  Facebook: { color: '#1877f2', metrics: '29.4K reach · 620 shares · 3.2% ER', defaultUrl: 'https://facebook.com/groups/b2bgrowth/posts/91', hook: '“Community breakdown of retargeting creatives that lowered demo CPA by 31%.”' },
};

const EXP_WEBSITE_TYPES = ['Landing Page', 'Blog Post', 'Product Page', 'Documentation', 'Case Study', 'Research Article'];
const EXP_FILE_TYPES = ['PDF', 'Document', 'CSV', 'Image', 'Presentation Deck', 'Plain Text / Markdown'];
const EXP_TEXT_CATEGORIES = ['Ideas', 'Hypothesis', 'Instructions', 'Raw Notes', 'Constraints', 'Customer Feedback'];

const EXP_JARVIS_PRESETS = [
  { id: 'content', name: 'Jarvis — Content Strategy', role: 'Content Strategy', defaultOutput: 'LinkedIn Post', quickPrompts: ['Draft 3 high-retention hooks', 'Repurpose into a LinkedIn + X pair', 'Critique against Brand Voice'] },
  { id: 'gtm', name: 'Jarvis — GTM Execution', role: 'GTM Execution', defaultOutput: 'GTM Strategy', quickPrompts: ['Synthesize launch positioning brief', 'Map ICP angles & proof points', 'Build a 14-day GTM sprint plan'] },
  { id: 'growth', name: 'Jarvis — Growth Analysis', role: 'Growth Analysis', defaultOutput: 'Growth Experiment', quickPrompts: ['Rank top 3 activation hypotheses', 'Estimate predicted vs baseline lift', 'Design an A/B hero test spec'] },
  { id: 'competitor', name: 'Jarvis — Competitor Research', role: 'Competitor Research', defaultOutput: 'Competitor Analysis', quickPrompts: ['Compare messaging gaps & wedge', 'Extract winning differentiation angles', 'Build objection battlecard'] },
  { id: 'seo', name: 'Jarvis — SEO & GEO Strategy', role: 'SEO & GEO Strategy', defaultOutput: 'Keyword Table', quickPrompts: ['Prioritize quick-win keyword clusters', 'Optimize pages for AI citations', 'Outline programmatic landing pages'] },
  { id: 'outbound', name: 'Jarvis — Outbound & Lead Gen', role: 'Outbound & Lead Gen', defaultOutput: 'Email Sequence', quickPrompts: ['Write 3-step signal-based sequence', 'Personalize opener by buyer pain', 'Send sequence via Email Plugin'] },
];

const EXP_PLUGINS_REGISTRY = [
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

const EXP_EXECUTION_STAGES = [
  'Reading context',
  'Understanding objective',
  'Selecting tools',
  'Gathering information',
  'Analyzing',
  'Generating output',
  'Completed',
];

function expTimeNow() {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function getExpCoLiftContexts() {
  const fallback = [
    { id: 'ck-overview', title: 'Company Overview & Mission', category: 'Company Profile', content: 'All-in-one go-to-market platform uniting marketing, multi-channel outbound, landing page experimentation, and ICP signal intelligence in one workspace.' },
    { id: 'ck-offer', title: 'Product Positioning & Core Offer', category: 'Product & Offer', content: 'Replaces disconnected point tools so lean growth teams can ship landing page tests, run outbound plays, and act on live buyer intent without manual handoffs.' },
    { id: 'ck-icp', title: 'Ideal Customer Profile (ICP)', category: 'ICP & Personas', content: 'Seed to Series B SaaS founders, Heads of Growth, and GTM engineers at teams of 5–80 looking to turn website traffic and social intent into qualified pipeline.' },
    { id: 'ck-voice', title: 'Brand Voice & Writing Rules', category: 'Brand Voice', content: 'Direct, concrete, and calm editorial voice. Lead with measurable outcomes, keep sentences concise, and avoid generic hype or buzzwords.' },
    { id: 'ck-competitors', title: 'Competitive Differentiation', category: 'Competitors', content: 'Shared Memory layer feeds customer context automatically into every agent and experiment.' },
  ];
  try {
    const stored = JSON.parse(expStorageGet('colift-company-knowledge') || 'null');
    if (Array.isArray(stored) && stored.length) return stored;
  } catch {}
  return fallback;
}

function saveExpToCoLiftContext(title, content, category = 'Custom', tags = ['experimental']) {
  try {
    const list = getExpCoLiftContexts();
    list.unshift({
      id: 'ck-' + expUid().slice(0, 8),
      title,
      category,
      source: 'Custom',
      active: true,
      tags,
      content,
    });
    expStorageSet('colift-company-knowledge', JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

/* ================================================================
   6 PREBUILT EXPERIMENT TEMPLATES
   ================================================================ */

function buildTemplateGraph(templateId) {
  const ctxList = getExpCoLiftContexts();
  const findCtx = (kw, idx) => ctxList.find(c => (c.title + ' ' + c.category).toLowerCase().includes(kw)) || ctxList[idx] || ctxList[0];

  if (templateId === 'blank') {
    return {
      category: 'Blank',
      description: 'Clean infinite canvas ready for custom nodes, context slices, and Jarvis agents.',
      metadata: {
        objective: '',
        hypothesis: '',
        targetAudience: '',
        successMetric: '',
        measuredBaseline: '',
        expectedOutcome: '',
        actualOutcome: '',
        learnings: '',
      },
      nodes: [],
      edges: [],
    };
  }

  if (templateId === 'content') {
    const voice = findCtx('voice', 3);
    const icp = findCtx('icp', 2);
    return {
      category: 'Content',
      description: 'Brand Context + Social Teardowns → Jarvis → Multi-format Content Variations.',
      metadata: {
        objective: 'Increase organic LinkedIn & X demo clicks with concrete product teardowns.',
        hypothesis: 'Combining Brand Voice rules with high-save social hook patterns will lift post CTR from 1.8% to 3.4%.',
        targetAudience: 'Seed–Series B SaaS Founders & Heads of Growth',
        successMetric: 'Profile-to-demo CTR (%)',
        measuredBaseline: '1.8% CTR (30-day measured average)',
        expectedOutcome: 'Predicted: 3.2%–3.6% CTR (+80% relative lift)',
        actualOutcome: 'Pending live test',
        learnings: '',
      },
      nodes: [
        { id: 'grp-1', type: 'experimentGroupNode', x: 30, y: 20, width: 1200, height: 610, title: 'Variant A — Teardown Hook Sprint', status: 'Running', hypothesis: 'Hook-first walkthrough carousels beat generic feature announcements.', result: '2 variations ready' },
        { id: 'n-ctx-1', type: 'contextNode', x: 64, y: 96, width: 278, title: voice.title, status: 'Synced', sourceId: voice.id, category: voice.category, originalContent: voice.content, content: voice.content, modifiedLocally: false },
        { id: 'n-soc-1', type: 'socialNode', x: 64, y: 318, width: 278, title: 'LinkedIn Teardown Benchmarks', status: 'Ready', platform: 'LinkedIn', metrics: EXP_SOCIAL_PLATFORMS.LinkedIn.metrics, hook: EXP_SOCIAL_PLATFORMS.LinkedIn.hook, links: [EXP_SOCIAL_PLATFORMS.LinkedIn.defaultUrl, 'https://x.com/growth-signals/status/1982'] },
        { id: 'n-ctx-2', type: 'contextNode', x: 396, y: 96, width: 278, title: icp.title, status: 'Synced', sourceId: icp.id, category: icp.category, originalContent: icp.content, content: icp.content, modifiedLocally: false },
        { id: 'n-jar-1', type: 'jarvisNode', x: 405, y: 302, width: 344, height: 245, title: 'Jarvis — Content Strategy', role: 'Content Strategy', status: 'Ready', autoPlugins: true, outputType: 'LinkedIn Post', prompt: 'Draft a crisp teardown post with 2 hook variations grounded in our Brand Voice.', stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: 'Connected to 3 context sources. Ready to synthesize high-converting content variations.' }] },
        { id: 'n-out-1', type: 'outputNode', x: 816, y: 126, width: 372, title: 'LinkedIn Teardown Post (v1)', status: 'Ready', outputType: 'LinkedIn Post', sourceJarvisId: 'n-jar-1', activeVersion: 0, compareMode: false, chartData: [{ label: 'Baseline', value: 18, display: '1.8%', predicted: false }, { label: 'Predicted', value: 34, display: '3.4%', predicted: true }], versions: [{ label: 'v1', timestamp: '09:12', content: 'Hook A: Most SaaS homepages hide the product behind a 30-minute demo form.\n\nWe tested placing a 45-second interactive workspace walkthrough right next to the hero headline:\n• Bounce rate dropped 19%\n• Qualified demo intent climbed from 1.8% → 3.4% (predicted)\n\nTakeaway: Let buyers feel the workflow before asking for their calendar.' }] },
      ],
      edges: [
        { id: 'e-1', source: 'n-ctx-1', target: 'n-jar-1' },
        { id: 'e-2', source: 'n-soc-1', target: 'n-jar-1' },
        { id: 'e-3', source: 'n-ctx-2', target: 'n-jar-1' },
        { id: 'e-4', source: 'n-jar-1', target: 'n-out-1' },
      ],
    };
  }

  if (templateId === 'gtm') {
    const prod = findCtx('offer', 1);
    const icp = findCtx('icp', 2);
    return {
      category: 'GTM',
      description: 'Product + ICP + Competitor URLs + Research Plugins → Jarvis → GTM Strategy.',
      metadata: {
        objective: 'Sharpen launch positioning wedge against fragmented GTM point solutions.',
        hypothesis: 'Leading with unified shared Memory + multi-agent execution increases enterprise demo conversion by 35%.',
        targetAudience: 'VP Growth, GTM Engineers, SaaS Founders',
        successMetric: 'Qualified Demo Conversion Rate',
        measuredBaseline: '2.4% visitor-to-demo',
        expectedOutcome: 'Predicted: 3.3% visitor-to-demo',
        actualOutcome: 'In progress',
        learnings: '',
      },
      nodes: [
        { id: 'n-ctx-1', type: 'contextNode', x: 40, y: 40, width: 272, title: prod.title, status: 'Synced', sourceId: prod.id, category: prod.category, originalContent: prod.content, content: prod.content, modifiedLocally: false },
        { id: 'n-ctx-2', type: 'contextNode', x: 40, y: 235, width: 272, title: icp.title, status: 'Synced', sourceId: icp.id, category: icp.category, originalContent: icp.content, content: icp.content, modifiedLocally: false },
        { id: 'n-web-1', type: 'websiteNode', x: 40, y: 425, width: 272, title: 'Competitor Landing Page', status: 'Ready', pageType: 'Landing Page', url: 'https://competitor.example/gtm-suite', content: 'Heavy focus on single-channel outbound volume; lacks unified memory graph or CRO experimentation.', insights: ['No shared context across SEO & Outbound', 'Pricing gated behind sales call'] },
        { id: 'n-plug-1', type: 'pluginNode', x: 370, y: 50, width: 270, title: 'Market & Web Research', pluginId: 'plug-web-research', category: 'Research', status: 'Ready', connectionStatus: 'Connected', approvalRequired: false, capability: 'Scrape competitor positioning', lastRun: 'Never', outputSummary: 'Ready to inspect live competitor positioning.' },
        { id: 'n-jar-1', type: 'jarvisNode', x: 370, y: 245, width: 340, height: 235, title: 'Jarvis — GTM Execution', role: 'GTM Execution', status: 'Ready', autoPlugins: true, outputType: 'GTM Strategy', prompt: 'Synthesize a positioning wedge & 14-day launch narrative from our Product, ICP, and Competitor URL.', stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: 'Ready to synthesize GTM launch strategy from 4 connected upstream sources.' }] },
        { id: 'n-out-1', type: 'outputNode', x: 775, y: 175, width: 365, title: 'GTM Positioning Strategy (v1)', status: 'Ready', outputType: 'GTM Strategy', sourceJarvisId: 'n-jar-1', activeVersion: 0, compareMode: false, chartData: [{ label: 'Baseline', value: 24, display: '2.4%', predicted: false }, { label: 'Predicted', value: 33, display: '3.3%', predicted: true }], versions: [{ label: 'v1', timestamp: '09:30', content: 'Positioning Wedge: “One shared memory graph driving every growth channel.”\n\n1. Hero Narrative: Contrast fragmented 5-tool stacks against coLift’s unified Memory + Agent canvas.\n2. Primary Proof: Live interactive workspace preview above the fold.\n3. Launch Sequence: Day 1 founder teardown → Day 4 interactive template drop → Day 10 customer lift case study.' }] },
      ],
      edges: [
        { id: 'e-1', source: 'n-ctx-1', target: 'n-jar-1' },
        { id: 'e-2', source: 'n-ctx-2', target: 'n-jar-1' },
        { id: 'e-3', source: 'n-web-1', target: 'n-jar-1' },
        { id: 'e-4', source: 'n-plug-1', target: 'n-jar-1' },
        { id: 'e-5', source: 'n-jar-1', target: 'n-out-1' },
      ],
    };
  }

  if (templateId === 'growth') {
    return {
      category: 'Growth',
      description: 'Growth Baseline + Past Learnings + Analytics Plugin → Jarvis → Ranked Growth Hypotheses.',
      metadata: {
        objective: 'Lift signup-to-first-experiment activation from 31% to 48%.',
        hypothesis: 'Presenting 1-click prebuilt templates on first open cuts blank-canvas drop-off by half.',
        targetAudience: 'New self-serve workspace signups',
        successMetric: 'Day-1 Activation Rate',
        measuredBaseline: '31% measured baseline',
        expectedOutcome: 'Predicted: 48% (+17pp lift)',
        actualOutcome: 'Pending test',
        learnings: '',
      },
      nodes: [
        { id: 'n-txt-1', type: 'textNode', x: 48, y: 60, width: 278, title: 'Activation Funnel Baseline', status: 'Ready', category: 'Hypothesis', content: '• Signup → Canvas open: 76%\n• Canvas open → First node added: 41%\n• Overall Day-1 activation: 31%\nConstraint: Must stay uncluttered and self-serve.' },
        { id: 'n-plug-1', type: 'pluginNode', x: 48, y: 270, width: 278, title: 'Growth Analytics & Funnels', pluginId: 'plug-analytics', category: 'Analytics', status: 'Ready', connectionStatus: 'Connected', approvalRequired: false, capability: 'Segment activation drop-off', lastRun: '08:50', outputSummary: 'Largest drop occurs within first 90s on empty canvas.' },
        { id: 'n-jar-1', type: 'jarvisNode', x: 390, y: 120, width: 342, height: 242, title: 'Jarvis — Growth Analysis', role: 'Growth Analysis', status: 'Ready', autoPlugins: true, outputType: 'Growth Experiment', prompt: 'Rank the top 3 activation experiments with ICE scores and predicted vs baseline conversion lift.', stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: 'Connected to baseline notes and Analytics plugin. Click Run to generate ranked hypotheses.' }] },
        { id: 'n-out-1', type: 'outputNode', x: 790, y: 100, width: 365, title: 'Ranked Growth Hypotheses (v1)', status: 'Ready', outputType: 'Growth Experiment', sourceJarvisId: 'n-jar-1', activeVersion: 0, compareMode: false, chartData: [{ label: 'Baseline', value: 31, display: '31%', predicted: false }, { label: 'Predicted', value: 48, display: '48%', predicted: true }], versions: [{ label: 'v1', timestamp: '09:45', content: '1. Empty-State Starter Card (ICE 9.1): Show “Create your first node” + “Explore templates” centered on blank canvas.\n2. Pre-wired Context Slice (ICE 8.4): Auto-attach Brand Voice on first template launch.\n3. One-Click Run Banner (ICE 7.9): Highlight Run Experiment once 2 nodes connect.' }] },
      ],
      edges: [
        { id: 'e-1', source: 'n-txt-1', target: 'n-jar-1' },
        { id: 'e-2', source: 'n-plug-1', target: 'n-jar-1' },
        { id: 'e-3', source: 'n-jar-1', target: 'n-out-1' },
      ],
    };
  }

  if (templateId === 'seo-geo') {
    return {
      category: 'SEO & GEO',
      description: 'Website + SEO & GEO Plugins → Jarvis → Search & AI Citation Visibility Strategy.',
      metadata: {
        objective: 'Increase ChatGPT & Perplexity citations alongside page-1 non-branded rankings.',
        hypothesis: 'Publishing structured comparison tables & canonical FAQ schemas doubles AI citation share.',
        targetAudience: 'High-intent B2B SaaS evaluators searching Google & AI engines',
        successMetric: 'AI Citation Share & Top-10 Keywords',
        measuredBaseline: '52% AI citation share · 5 top-10 keywords',
        expectedOutcome: 'Predicted: 74% AI citation share · 14 top-10 keywords',
        actualOutcome: 'Pending sprint',
        learnings: '',
      },
      nodes: [
        { id: 'n-web-1', type: 'websiteNode', x: 48, y: 65, width: 278, title: 'coLift Homepage & Features', status: 'Ready', pageType: 'Product Page', url: 'https://colift.ai', content: 'Core workspace positioning covering Memory, Experiments, SEO, and Outbound Agents.', insights: ['Strong brand clarity', 'Missing structured comparison schema for GEO citations'] },
        { id: 'n-plug-1', type: 'pluginNode', x: 48, y: 275, width: 278, title: 'SEO & GEO Analyzer', pluginId: 'plug-seo-geo', category: 'Search & AI Visibility', status: 'Ready', connectionStatus: 'Connected', approvalRequired: false, capability: 'Audit AI citation gaps', lastRun: '09:10', outputSummary: 'Found 6 high-intent low-KD terms with AI Overview slots.' },
        { id: 'n-jar-1', type: 'jarvisNode', x: 390, y: 120, width: 342, height: 242, title: 'Jarvis — SEO & GEO Strategy', role: 'SEO & GEO Strategy', status: 'Ready', autoPlugins: true, outputType: 'Keyword Table', prompt: 'Build a prioritized SEO + GEO citation table with quick-win pages to ship this week.', stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: 'SEO & GEO plugin connected. Ready to build your search & citation sprint.' }] },
        { id: 'n-out-1', type: 'outputNode', x: 790, y: 100, width: 365, title: 'SEO & GEO Visibility Plan (v1)', status: 'Ready', outputType: 'Keyword Table', sourceJarvisId: 'n-jar-1', activeVersion: 0, compareMode: false, chartData: [{ label: 'Baseline', value: 52, display: '52%', predicted: false }, { label: 'Predicted', value: 74, display: '74%', predicted: true }], versions: [{ label: 'v1', timestamp: '10:02', content: '| Keyword Cluster | KD | GEO Opportunity |\n| icp buyer intent signals | 27 | Comparison guide + FAQ schema |\n| ai seo audit checklist | 24 | Interactive checklist page |\n| gtm automation platform | 42 | Category benchmark teardown |' }] },
      ],
      edges: [
        { id: 'e-1', source: 'n-web-1', target: 'n-jar-1' },
        { id: 'e-2', source: 'n-plug-1', target: 'n-jar-1' },
        { id: 'e-3', source: 'n-jar-1', target: 'n-out-1' },
      ],
    };
  }

  // outbound
  const icp = findCtx('icp', 2);
  return {
    category: 'Outbound',
    description: 'ICP + Pain Points + Enrichment & Approval-Gated Email Plugins → Jarvis → Outbound Sequence.',
    metadata: {
      objective: 'Lift cold-to-interested reply rate using signal-triggered outbound messaging.',
      hypothesis: 'Triggering outreach off hiring & landing-redesign signals doubles reply rate over static lists.',
      targetAudience: 'Heads of Growth hiring first GTM engineer',
      successMetric: 'Positive Reply Rate (%)',
      measuredBaseline: '4.1% measured reply rate',
      expectedOutcome: 'Predicted: 8.6% positive reply rate',
      actualOutcome: 'Awaiting approval before dispatch',
      learnings: '',
    },
    nodes: [
      { id: 'n-ctx-1', type: 'contextNode', x: 42, y: 40, width: 270, title: icp.title, status: 'Synced', sourceId: icp.id, category: icp.category, originalContent: icp.content, content: icp.content, modifiedLocally: false },
      { id: 'n-txt-1', type: 'textNode', x: 42, y: 230, width: 270, title: 'Buyer Pain Points', status: 'Ready', category: 'Customer Feedback', content: '• Disconnected SEO, outbound, and CRO tools\n• Agents forget customer context between campaigns\n• Hard to test messaging hypotheses rapidly' },
      { id: 'n-plug-1', type: 'pluginNode', x: 42, y: 410, width: 270, title: 'ICP Lead Enrichment', pluginId: 'plug-enrichment', category: 'Outbound', status: 'Ready', connectionStatus: 'Connected', approvalRequired: false, capability: 'Detect hiring & launch triggers', lastRun: '09:20', outputSummary: '38 matching SaaS accounts flagged this week.' },
      { id: 'n-plug-2', type: 'pluginNode', x: 375, y: 40, width: 290, title: 'Outbound Email Dispatcher', pluginId: 'plug-email-sender', category: 'External Action', status: 'Ready', connectionStatus: 'Connected', approvalRequired: true, capability: 'Send outbound email sequence', lastRun: 'Awaiting approval', outputSummary: 'Protected by explicit human approval gate.' },
      { id: 'n-jar-1', type: 'jarvisNode', x: 375, y: 235, width: 342, height: 242, title: 'Jarvis — Outbound & Lead Gen', role: 'Outbound & Lead Gen', status: 'Ready', autoPlugins: false, outputType: 'Email Sequence', prompt: 'Draft a 3-step signal-based email sequence and prepare dispatch via Outbound Email Dispatcher.', stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: 'Approval-gated Email Dispatcher attached. Running will pause for your approval before external send.' }] },
      { id: 'n-out-1', type: 'outputNode', x: 785, y: 175, width: 365, title: 'Signal-Based Sequence (v1)', status: 'Ready', outputType: 'Email Sequence', sourceJarvisId: 'n-jar-1', activeVersion: 0, compareMode: false, chartData: [{ label: 'Baseline', value: 41, display: '4.1%', predicted: false }, { label: 'Predicted', value: 86, display: '8.6%', predicted: true }], versions: [{ label: 'v1', timestamp: '10:15', content: 'Email 1 (Day 1): Noticed you are hiring your first GTM engineer — most teams hit a wall keeping ICP context synced across SEO and outbound.\n\nEmail 2 (Day 4): Built a 2-minute interactive teardown canvas for your homepage hero.\n\nEmail 3 (Day 8): Worth sharing the benchmark notes even if timing isn’t now?' }] },
    ],
    edges: [
      { id: 'e-1', source: 'n-ctx-1', target: 'n-jar-1' },
      { id: 'e-2', source: 'n-txt-1', target: 'n-jar-1' },
      { id: 'e-3', source: 'n-plug-1', target: 'n-jar-1' },
      { id: 'e-4', source: 'n-plug-2', target: 'n-jar-1' },
      { id: 'e-5', source: 'n-jar-1', target: 'n-out-1' },
    ],
  };
}

const EXP_TEMPLATES = [
  { id: 'content', name: 'Content Experiment', category: 'Content', summary: 'Brand Context + Social Teardowns → Jarvis → Content Variations', nodeCount: 6 },
  { id: 'gtm', name: 'GTM Experiment', category: 'GTM', summary: 'Product + ICP + Competitor URLs + Research Plugins → Jarvis → GTM Strategy', nodeCount: 6 },
  { id: 'growth', name: 'Growth Experiment', category: 'Growth', summary: 'Growth Baseline + Past Learnings + Analytics Plugin → Jarvis → Ranked Hypotheses', nodeCount: 4 },
  { id: 'seo-geo', name: 'SEO & GEO Experiment', category: 'SEO & GEO', summary: 'Website + SEO & GEO Plugins → Jarvis → Search & Citation Visibility Strategy', nodeCount: 4 },
  { id: 'outbound', name: 'Outbound Experiment', category: 'Outbound', summary: 'ICP + Pain Points + Enrichment & Approval-Gated Email Plugins → Sequence', nodeCount: 6 },
  { id: 'blank', name: 'Blank Experiment', category: 'Blank', summary: 'Clean dotted infinite canvas displaying the empty-state onboarding card.', nodeCount: 0 },
];

function createExperimentFromTemplate(templateId, customName) {
  const tpl = EXP_TEMPLATES.find(t => t.id === templateId) || EXP_TEMPLATES[5];
  const built = buildTemplateGraph(tpl.id);
  const now = expTimeNow();
  return {
    id: 'exp-' + expUid().slice(0, 8),
    name: customName || tpl.name,
    category: built.category,
    description: built.description,
    starred: false,
    updatedAt: Date.now(),
    updatedLabel: 'Today · ' + now,
    viewport: { x: 48, y: 32, zoom: 0.85 },
    metadata: built.metadata,
    nodes: built.nodes,
    edges: built.edges,
    versions: [
      { id: 'ver-' + expUid().slice(0, 6), label: 'Initial snapshot', timestamp: 'Today · ' + now, nodes: structuredClone(built.nodes), edges: structuredClone(built.edges), metadata: structuredClone(built.metadata) },
    ],
  };
}

function loadExpStore() {
  try {
    const raw = expStorageGet(EXP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.experiments)) return parsed;
    }
  } catch {}
  const exp1 = createExperimentFromTemplate('content', 'Q4 Hero Teardown & LinkedIn Sprint');
  exp1.starred = true;
  const exp2 = createExperimentFromTemplate('outbound', 'Signal-Based Outbound Approval Flow');
  exp2.updatedAt = Date.now() - 3600 * 1000;
  exp2.updatedLabel = '1h ago';
  const exp3 = createExperimentFromTemplate('seo-geo', 'GEO AI Citation Visibility Sprint');
  exp3.updatedAt = Date.now() - 7200 * 1000;
  exp3.updatedLabel = '2h ago';
  return { experiments: [exp1, exp2, exp3], activeExperimentId: null };
}

function saveExpStore(store) {
  try {
    expStorageSet(EXP_STORAGE_KEY, JSON.stringify(store));
  } catch {}
}

/* ================================================================
   JARVIS GRAPH EXECUTION ENGINE
   - Explicit upstream traversal (up to 2 hops through Output/Jarvis)
   - Cycle protection
   - Operational vs Pending plugin handling & Approval gate detection
   - Structured output & Predicted vs Measured synthesis
   ================================================================ */

function resolveConnectedUpstream(jarvisId, nodes, edges) {
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const visited = new Set([jarvisId]);
  const inputs = [];
  const plugins = [];
  const edgeIds = [];
  let cycleDetected = false;

  function traverse(targetId, depth) {
    if (depth > 2) return;
    const incoming = edges.filter(e => e.target === targetId);
    for (const edge of incoming) {
      if (visited.has(edge.source)) {
        if (edge.source === jarvisId) cycleDetected = true;
        continue;
      }
      const srcNode = byId[edge.source];
      if (!srcNode || srcNode.type === 'experimentGroupNode') continue;
      visited.add(srcNode.id);
      edgeIds.push(edge.id);
      if (srcNode.type === 'pluginNode') {
        plugins.push(srcNode);
      } else {
        inputs.push(srcNode);
        if (srcNode.type === 'outputNode' || srcNode.type === 'jarvisNode') {
          traverse(srcNode.id, depth + 1);
        }
      }
    }
  }

  traverse(jarvisId, 1);
  return { inputs, plugins, edgeIds, cycleDetected };
}

function detectApprovalRequirement(jarvisNode, connectedPlugins, promptText) {
  const gatedPlugin = connectedPlugins.find(p => p.connectionStatus === 'Connected' && p.approvalRequired);
  if (gatedPlugin) {
    return {
      pluginName: gatedPlugin.title,
      action: gatedPlugin.capability || 'Execute external action',
      reason: `“${gatedPlugin.title}” performs an external action and requires explicit approval before running.`,
    };
  }
  if (/\b(send|publish|dispatch|spend|launch ad|post live)\b/i.test(promptText || '')) {
    return {
      pluginName: 'External Action Policy',
      action: 'External publish / send request detected in prompt',
      reason: 'High-impact external actions require explicit approval before execution.',
    };
  }
  return null;
}

function synthesizeStructuredOutput(jarvisNode, upstream, promptText) {
  const prompt = (promptText || jarvisNode.prompt || 'Synthesize actionable growth experiment').trim();
  const outputType = jarvisNode.outputType || 'Growth Experiment';
  const contextNames = upstream.inputs.map(n => n.title);
  const operationalPlugins = upstream.plugins.filter(p => p.connectionStatus === 'Connected');
  const pendingPlugins = upstream.plugins.filter(p => p.connectionStatus !== 'Connected');

  const autoTools = jarvisNode.autoPlugins && operationalPlugins.length === 0
    ? ['Market & Web Research (Auto)', 'Growth Analytics (Auto)']
    : operationalPlugins.map(p => `${p.title} (${p.capability || 'Active'})`);

  const lines = [
    `# ${outputType} — ${jarvisNode.role || 'Jarvis'}`,
    `Objective: ${prompt}`,
    '',
    `Connected Working Context (${contextNames.length}): ${contextNames.length ? contextNames.join(' · ') : 'Direct prompt only (connect context cards for richer synthesis)'}`,
    `Tools Executed: ${autoTools.length ? autoTools.join(', ') : 'None attached'}`,
  ];

  if (pendingPlugins.length) {
    lines.push(`Skipped (Pending Integration): ${pendingPlugins.map(p => p.title).join(', ')}`);
  }
  if (upstream.cycleDetected) {
    lines.push('Graph Notice: Recursive loop detected and safely bypassed via cycle guard.');
  }

  lines.push('');
  if (outputType === 'Keyword Table') {
    lines.push('| Opportunity Cluster | Difficulty | Target Angle |');
    lines.push('| --- | --- | --- |');
    lines.push('| High-intent problem comparison | Easy (24) | Interactive benchmark table |');
    lines.push('| Workflow teardown guide | Medium (38) | Step-by-step visual proof |');
    lines.push('| AI citation FAQ hub | Easy (19) | Canonical structured schema |');
  } else if (outputType === 'Email Sequence') {
    lines.push('Step 1 (Day 1 · Signal Opener): Reference the exact workflow trigger captured in connected context.');
    lines.push('Step 2 (Day 4 · Proof Drop): Share a 60-second visual teardown instead of a generic calendar link.');
    lines.push('Step 3 (Day 8 · Low-Friction Close): Offer the benchmark sheet directly in reply.');
  } else if (outputType === 'LinkedIn Post' || outputType === 'Content Draft' || outputType === 'YouTube Script') {
    lines.push('Hook: Stop treating growth channels as isolated silos — connect your customer context before writing a single line.');
    lines.push('');
    lines.push('Core Breakdown:');
    lines.push('1. Selective Context: Pull only the exact Brand Voice & ICP slices needed for this test.');
    lines.push('2. Visual Orchestration: Compare Variant A vs Variant B outputs side by side.');
    lines.push('3. Closed Loop: Promote validated learnings directly back into CoLift Memory.');
  } else {
    lines.push('Key Recommendations:');
    lines.push('1. Anchor messaging directly on the top buyer friction extracted from connected sources.');
    lines.push('2. Ship a focused Variant B comparison group to validate predicted conversion lift.');
    lines.push('3. Track measured outcomes in Hypothesis & Versions and promote validated learnings to CoLift Context.');
  }

  const baseVal = 24 + (contextNames.length * 4) % 18;
  const predVal = Math.min(92, baseVal + 16 + operationalPlugins.length * 5);

  return {
    content: lines.join('\n'),
    timestamp: expTimeNow(),
    chartData: [
      { label: 'Baseline', value: baseVal, display: `${(baseVal / 10).toFixed(1)}%`, predicted: false },
      { label: 'Predicted', value: predVal, display: `${(predVal / 10).toFixed(1)}%`, predicted: true },
    ],
  };
}

function findNonOverlappingOutputPos(jarvisNode, nodes, edges, getDims) {
  const jw = (getDims ? getDims(jarvisNode).w : jarvisNode.width) || 344;
  const baseX = Math.round(jarvisNode.x + jw + 68);
  let y = Math.round(jarvisNode.y - 20);
  const siblings = edges
    .filter(e => e.source === jarvisNode.id)
    .map(e => nodes.find(n => n.id === e.target))
    .filter(Boolean);
  for (const sib of siblings) {
    const sh = (getDims ? getDims(sib).h : sib.height) || 370;
    y = Math.max(y, Math.round(sib.y + sh + 28));
  }
  return { x: baseX, y };
}
