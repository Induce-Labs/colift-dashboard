import type { McpConfig } from '../types';
import { getBrain, getCollections, getConnectors, getKnowledge, getSavedItems } from './store';

export const maskedToken = (token: string) => token.slice(0, 14) + '••••••••' + token.slice(-4);

export function clientSnippet(mcp: McpConfig, client: string): string {
  const config = { mcpServers: { 'colift-memory': { url: mcp.endpoint, headers: { Authorization: `Bearer ${maskedToken(mcp.token)}` } } } };
  if (client === 'cursor') return `// .cursor/mcp.json\n` + JSON.stringify(config, null, 2);
  if (client === 'windsurf') return `// ~/.codeium/windsurf/mcp_config.json\n` + JSON.stringify(config, null, 2);
  if (client === 'json') {
    return JSON.stringify(
      { server: 'colift-memory-mcp', transport: 'sse', endpoint: mcp.endpoint, enabledTools: Object.entries(mcp.tools).filter(([, on]) => on).map(([id]) => id) },
      null,
      2,
    );
  }
  return `// claude_desktop_config.json\n` + JSON.stringify(config, null, 2);
}

/** A preview of each tool against the data stored in this browser. */
export function runLocalTool(mcp: McpConfig, tool: string, query: string) {
  if (!mcp.enabled) return { status: 'paused', message: 'Memory MCP server is currently paused. Enable it above to accept requests.' };
  if (!mcp.tools[tool]) return { status: 'forbidden', tool, message: 'This tool is disabled in Memory MCP permissions.' };
  const q = query.trim().toLowerCase();
  if (tool === 'memory.get_company_knowledge') {
    const items = getKnowledge().filter((k) => k.active && (!q || (k.title + ' ' + k.content).toLowerCase().includes(q)));
    return { tool, count: items.length, results: items.map(({ title, category, source, content }) => ({ title, category, source, content })) };
  }
  if (tool === 'memory.search_contexto') {
    const items = getSavedItems().filter((i) => !q || (i.title + ' ' + i.snippet + ' ' + i.source).toLowerCase().includes(q));
    return { tool, query: query || '*', count: items.length, results: items.slice(0, 5).map(({ title, source, savedAt, snippet }) => ({ title, source, savedAt, snippet })) };
  }
  if (tool === 'memory.list_collections') {
    const saved = getSavedItems();
    const collections = getCollections().map((c) => ({ id: c.id, name: c.name, items: saved.filter((i) => i.collectionId === c.id).length }));
    return { tool, count: collections.length, collections };
  }
  if (tool === 'memory.query_brain_graph') {
    const brain = getBrain();
    const nodes = brain.nodes.filter((n) => !q || (n.title + ' ' + (n.notes || '')).toLowerCase().includes(q));
    return { tool, matchedNodes: nodes.length, totalEdges: brain.edges.length, nodes: nodes.slice(0, 6).map(({ id, title, kind }) => ({ id, title, kind })) };
  }
  if (tool === 'memory.save_item') return { tool, ok: true, preview: 'Ready to accept write payloads into Added Items once connected to a live workspace backend.' };
  return { tool, ok: true, connectedSources: getConnectors().filter((c) => c.connected).map((c) => c.name) };
}
