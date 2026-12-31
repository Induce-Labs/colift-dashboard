// Local simulation of an agent run: it reads the connected cards and writes a draft.
import type { Approval, Edge, ExpNode } from '../types';
import { timeNow } from './templates';

export function resolveUpstream(jarvisId: string, nodes: ExpNode[], edges: Edge[]) {
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const visited = new Set([jarvisId]);
  const inputs: ExpNode[] = [];
  const plugins: ExpNode[] = [];
  const edgeIds: string[] = [];
  let cycleDetected = false;

  function traverse(targetId: string, depth: number) {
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

export function detectApproval(connectedPlugins: ExpNode[], promptText: string): Approval | null {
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

export function synthesizeOutput(jarvisNode: ExpNode, upstream: ReturnType<typeof resolveUpstream>, promptText: string) {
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
    timestamp: timeNow(),
    chartData: [
      { label: 'Baseline', value: baseVal, display: `${(baseVal / 10).toFixed(1)}%`, predicted: false },
      { label: 'Predicted', value: predVal, display: `${(predVal / 10).toFixed(1)}%`, predicted: true },
    ],
  };
}

export function freeOutputPosition(jarvisNode: ExpNode, nodes: ExpNode[], edges: Edge[], getDims: (node: ExpNode) => { w: number; h: number }) {
  const jw = getDims(jarvisNode).w || 344;
  const baseX = Math.round(jarvisNode.x + jw + 68);
  let y = Math.round(jarvisNode.y - 20);
  const siblings = edges
    .filter(e => e.source === jarvisNode.id)
    .map(e => nodes.find(n => n.id === e.target))
    .filter((n): n is ExpNode => Boolean(n));
  for (const sib of siblings) {
    const sh = getDims(sib).h || 370;
    y = Math.max(y, Math.round(sib.y + sh + 28));
  }
  return { x: baseX, y };
}
