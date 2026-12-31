import { uid } from '@/shared/lib/storage';
import type { ContextSlice } from '@/shared/types/context';
import { EXP_SOCIAL_PLATFORMS, EXP_TEMPLATES } from '../constants/catalog';
import type { Experiment, Graph, Store } from '../types';

export function timeNow(): string {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

export function buildTemplateGraph(templateId: string, ctxList: ContextSlice[]): Graph {
  const findCtx = (kw: string, idx: number): ContextSlice => ctxList.find(c => (c.title + ' ' + c.category).toLowerCase().includes(kw)) || ctxList[idx] || ctxList[0]!;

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
        { id: 'n-soc-1', type: 'socialNode', x: 64, y: 318, width: 278, title: 'LinkedIn Teardown Benchmarks', status: 'Ready', platform: 'LinkedIn', metrics: EXP_SOCIAL_PLATFORMS.LinkedIn!.metrics, hook: EXP_SOCIAL_PLATFORMS.LinkedIn!.hook, links: [EXP_SOCIAL_PLATFORMS.LinkedIn!.defaultUrl, 'https://x.com/growth-signals/status/1982'] },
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

export function createExperiment(templateId: string, context: ContextSlice[], customName?: string): Experiment {
  const template = EXP_TEMPLATES.find((t) => t.id === templateId) ?? EXP_TEMPLATES[5]!;
  const built = buildTemplateGraph(template.id, context);
  const now = timeNow();
  return {
    id: 'exp-' + uid().slice(0, 8),
    name: customName || template.name,
    category: built.category,
    description: built.description,
    starred: false,
    updatedAt: Date.now(),
    updatedLabel: 'Today · ' + now,
    viewport: { x: 48, y: 32, zoom: 0.85 },
    metadata: built.metadata,
    nodes: built.nodes,
    edges: built.edges,
    versions: [{ id: 'ver-' + uid().slice(0, 6), label: 'Initial snapshot', timestamp: 'Today · ' + now, nodes: structuredClone(built.nodes), edges: structuredClone(built.edges), metadata: structuredClone(built.metadata) }],
  };
}

/** What a first-time visitor sees. */
export function sampleStore(context: ContextSlice[]): Store {
  const first = createExperiment('content', context, 'Q4 Hero Teardown & LinkedIn Sprint');
  first.starred = true;
  const second = createExperiment('outbound', context, 'Signal-Based Outbound Approval Flow');
  second.updatedAt = Date.now() - 3600 * 1000;
  second.updatedLabel = '1h ago';
  const third = createExperiment('seo-geo', context, 'GEO AI Citation Visibility Sprint');
  third.updatedAt = Date.now() - 7200 * 1000;
  third.updatedLabel = '2h ago';
  return { experiments: [first, second, third], activeExperimentId: null };
}
