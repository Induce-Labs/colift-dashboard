'use client';

import { useState, type FormEvent } from 'react';
import { uid, writeJson } from '@/shared/lib/storage';
import { MCP_TOOL_DEFS } from '../constants/data';
import { clientSnippet, maskedToken, runLocalTool } from '../services/mcp';
import { getMcp, KEYS } from '../services/store';
import type { McpConfig } from '../types';
import { PageHeader } from './LibraryParts';
import { formValues } from './parts';

const CLIENTS = [['claude', 'Claude Desktop'], ['cursor', 'Cursor'], ['windsurf', 'Windsurf'], ['json', 'Manifest']] as const;
export const GUIDES = [
  {
    name: 'ChatGPT',
    steps: [
      'Open Plugins and choose Add → Add custom MCP server. Enable developer mode if the option is hidden.',
      'Name it coLift Memory, paste the server URL, and select OAuth. Use ChatGPT’s published identity if asked.',
      'Connect, sign in to coLift, and approve read access.',
    ],
    help: 'https://developers.openai.com/plugins/deploy/connect-chatgpt',
  },
  {
    name: 'Claude',
    steps: [
      'Open Customize → Connectors, then choose Add → Custom → Web.',
      'Name it coLift Memory, paste the server URL, and choose OAuth with Claude’s published identity (CIMD).',
      'Add the connector, sign in to coLift, and approve read access.',
    ],
    help: 'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp',
  },
];
const DEFAULT_TOOL = 'memory.get_company_knowledge';

export function MemoryMcp() {
  const [mcp, setMcp] = useState(getMcp);
  const [client, setClient] = useState('claude');
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState('');
  // The tester starts over whenever the server settings change.
  const [revision, setRevision] = useState(0);
  const enabled = Object.values(mcp.tools).filter(Boolean).length;

  const persist = (next: McpConfig, message: string) => {
    setMcp(next);
    writeJson(KEYS.mcp, next);
    setNotice(message);
    setRevision((r) => r + 1);
  };
  const copy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setNotice(`Copied ${label} to clipboard.`);
  };

  const copyGuide = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(`${label} copied.`);
    } catch {
      setCopied('Clipboard unavailable. You can select and copy the text on this page.');
    }
  };

  return (
    <div className="cx-page">
      <PageHeader title="Memory MCP" description="Connect ChatGPT or Claude to read your saved coLift Collections." />
      <section className="cx-server" aria-label="MCP server">
        <h2>Server URL</h2>
        <div>
          <code>{mcp.endpoint}</code>
          <button type="button" onClick={() => void copyGuide(mcp.endpoint, 'Server URL')}>Copy URL</button>
        </div>
        <p role="status">{copied}</p>
      </section>
      <div className="cx-guides">
        {GUIDES.map(({ name, steps, help }) => (
          <section key={name} className="cx-connection">
            <h2>{name}</h2>
            <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <div className="cx-guide-foot">
              <button type="button" className="cx-pill" onClick={() => void copyGuide([`Connect coLift to ${name}`, `Server URL: ${mcp.endpoint}`, ...steps.map((step, index) => `${index + 1}. ${step}`)].join('\n'), `${name} instructions`)}>Copy instructions</button>
              <a href={help} target="_blank" rel="noreferrer">{name} setup help</a>
            </div>
          </section>
        ))}
      </div>
      <p className="cx-hint">After connecting, ask “What have I saved in coLift?”</p>
      <p className="mem-notice" role="status">{notice || `Memory MCP exposes ${enabled} enabled memory tools over SSE.`}</p>
      <div className="mcp-layout">
        <section className="mcp-card">
          <div className="mcp-card-head">
            <div>
              <h2>Memory MCP Server</h2>
              <p>Connect external AI clients directly to coLift Company Knowledge, Added Items, Collections, and Brain.</p>
            </div>
            <div className="mem-actions">
              <span className="status-pill">
                <span className={`status-dot ${mcp.enabled ? 'status-dot--green' : 'status-dot--red'}`} aria-hidden="true" />
                {mcp.enabled ? 'Active' : 'Paused'}
              </span>
              <button type="button" className={`mem-btn mem-btn-sm ${mcp.enabled ? '' : 'mem-btn-primary'}`} onClick={() => persist({ ...mcp, enabled: !mcp.enabled }, mcp.enabled ? 'Memory MCP server paused.' : 'Memory MCP server enabled.')}>
                {mcp.enabled ? 'Pause server' : 'Enable server'}
              </button>
            </div>
          </div>
          <div className="mcp-endpoint-grid">
            <div className="mcp-copy-box">
              <span className="mcp-copy-label">SSE Endpoint URL</span>
              <div className="mcp-copy-row">
                <code>{mcp.endpoint}</code>
                <button type="button" className="mem-btn mem-btn-sm" onClick={() => copy(mcp.endpoint, 'endpoint URL')}>Copy</button>
              </div>
            </div>
            <div className="mcp-copy-box">
              <span className="mcp-copy-label">Memory Access Token</span>
              <div className="mcp-copy-row">
                <code>{maskedToken(mcp.token)}</code>
                <div className="mem-actions">
                  <button type="button" className="mem-btn mem-btn-sm" onClick={() => copy(mcp.token, 'access token')}>Copy</button>
                  <button type="button" className="mem-btn mem-btn-sm" onClick={() => persist({ ...mcp, token: 'clft_mcp_live_' + uid().replace(/-/g, '').slice(0, 16) }, 'Rotated Memory MCP access token.')}>Rotate</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mcp-two-col">
          <section className="mcp-card mcp-col-left">
            <div className="mcp-card-head">
              <div>
                <h2>Exposed Memory Tools</h2>
                <p>Control which read, write, and sync actions external MCP clients can invoke.</p>
              </div>
              <span className="mem-badge tabular-nums">{enabled} / {MCP_TOOL_DEFS.length} enabled</span>
            </div>
            <div className="mcp-tools-list">
              {MCP_TOOL_DEFS.map((tool) => (
                <div key={tool.id} className="mcp-tool-row">
                  <div className="mcp-tool-info">
                    <div className="mcp-tool-name">
                      <code>{tool.id}</code>
                      <span className={`mem-badge ${tool.scope === 'Read' ? 'mem-badge--predefined' : tool.scope === 'Write' ? 'mem-badge--custom' : ''}`}>{tool.scope}</span>
                    </div>
                    <p>{tool.description}</p>
                  </div>
                  <label className="ck-switch">
                    <input type="checkbox" checked={Boolean(mcp.tools[tool.id])} onChange={(e) => persist({ ...mcp, tools: { ...mcp.tools, [tool.id]: e.target.checked } }, `${e.target.checked ? 'Enabled' : 'Disabled'} ${tool.id}.`)} />
                    <span>{mcp.tools[tool.id] ? 'On' : 'Off'}</span>
                  </label>
                </div>
              ))}
            </div>
          </section>

          <section className="mcp-card mcp-col-right">
            <div className="mcp-card-head">
              <div>
                <h2>Client Setup</h2>
                <p>Paste into your MCP-compatible IDE or assistant.</p>
              </div>
              <button type="button" className="mem-btn mem-btn-sm" onClick={() => copy(clientSnippet(mcp, client), 'MCP client config')}>Copy config</button>
            </div>
            <div className="mem-filters" style={{ marginBottom: 8 }}>
              {CLIENTS.map(([id, label]) => (
                <button key={id} type="button" className="mem-chip" aria-pressed={id === client} onClick={() => { setClient(id); setRevision((r) => r + 1); }}>{label}</button>
              ))}
            </div>
            <pre className="mcp-code-block">{clientSnippet(mcp, client)}</pre>
          </section>
        </div>

        <section className="mcp-card">
          <div className="mcp-card-head">
            <div>
              <h2>Live Memory Tool Tester</h2>
              <p>Run a local preview query against your current coLift Memory data.</p>
            </div>
          </div>
          <Tester key={revision} mcp={mcp} />
        </section>
      </div>
    </div>
  );
}

function Tester({ mcp }: { mcp: McpConfig }) {
  const [output, setOutput] = useState(() => JSON.stringify(runLocalTool(mcp, DEFAULT_TOOL, ''), null, 2));
  const run = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setOutput(JSON.stringify(runLocalTool(mcp, formValues(event.currentTarget)('tool'), String(data.get('query') ?? '')), null, 2));
  };
  return (
    <form className="mcp-runner" onSubmit={run}>
      <div className="mcp-runner-row">
        <select name="tool" defaultValue={DEFAULT_TOOL}>{MCP_TOOL_DEFS.map((t) => <option key={t.id} value={t.id}>{t.id}</option>)}</select>
        <input name="query" placeholder="Optional filter query (e.g. ICP, Notion, pricing)…" />
        <button type="submit" className="mem-btn mem-btn-primary">Run test</button>
      </div>
      <pre className="mcp-output">{output}</pre>
    </form>
  );
}
