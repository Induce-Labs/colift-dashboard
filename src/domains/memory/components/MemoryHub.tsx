'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NavIcon } from '@/shared/components/NavIcon';
import { inkAware } from '@/shared/lib/color';
import { getBrain, getCollections, getConnectors, getKnowledge, getMcp, getSavedItems } from '../services/store';

export function MemoryHub() {
  const [data] = useState(() => ({ knowledge: getKnowledge(), saved: getSavedItems(), collections: getCollections(), brain: getBrain(), connectors: getConnectors(), mcp: getMcp() }));
  const { knowledge, saved, collections, brain, connectors, mcp } = data;
  const active = knowledge.filter((item) => item.active).length;
  const connected = connectors.filter((c) => c.connected).length;
  const tools = Object.values(mcp.tools).filter(Boolean).length;

  const kpis = [
    ['Company knowledge', knowledge.length, `${active} active in Memory`],
    ['Added Items', saved.length, `Across ${collections.length} collections`],
    ['Connected sources', connected, `${connectors.length} total connectors`],
    ['Memory MCP', tools, mcp.enabled ? 'Server active' : 'Server paused'],
  ] as const;

  const modules = [
    { section: 'company-knowledge', icon: 'company-knowledge', title: 'Company Knowledge', desc: 'Central one-page library for predefined onboarding context and custom company knowledge blocks.', stat: `${active} active · ${knowledge.length} total`, dot: '#f2bc79' },
    { section: 'added-items', icon: 'contexto', title: 'Added Items', desc: 'Recent saved items feed across links, highlighted quotes, imported folders, screenshots, and files.', stat: `${saved.length} saved items`, dot: '#eca5c4' },
    { section: 'collections', icon: 'collections', title: 'Collections', desc: 'Browse your saved content library by format or create your own custom pastel collections.', stat: `${collections.filter((c) => !c.builtin).length} collections`, dot: '#a99af4' },
    { section: 'brain', icon: 'brain', title: 'Brain', desc: 'Visual mind map board connecting company knowledge, saved items, connectors, and campaigns.', stat: `${brain.nodes.length} nodes · ${brain.edges.length} links`, dot: '#85b6f9' },
    { section: 'connectors', icon: 'connectors', title: 'Connectors', desc: 'Sync Telegram, Google Drive, Notion, Slack, Chrome Extension, GitHub, and other sources.', stat: `${connected} connected · ${connectors.length} available`, dot: '#83ceac' },
    { section: 'mcp', icon: 'memory-mcp', title: 'Memory MCP', desc: 'Connect Claude Desktop, Cursor, or external agents directly to the coLift Memory layer.', stat: `${mcp.enabled ? 'Active' : 'Paused'} · ${tools} tools`, dot: '#111111' },
  ];

  return (
    <>
      <section className="mem-kpi-grid" aria-label="Memory metrics">
        {kpis.map(([label, value, sub]) => (
          <div key={label} className="mem-kpi-card">
            <span className="mem-kpi-label">{label}</span>
            <strong className="mem-kpi-value">{value}</strong>
            <span className="mem-kpi-sub">{sub}</span>
          </div>
        ))}
      </section>
      <section className="mem-hub-grid" aria-label="Memory modules">
        {modules.map((mod) => (
          <Link key={mod.section} className="mem-hub-card" href={`/memory/${mod.section}`}>
            <div>
              <div className="mem-hub-top">
                <span className="mem-hub-icon"><NavIcon id={mod.icon} /></span>
                <span className="channel-dot" style={{ background: inkAware(mod.dot) }} aria-hidden="true" />
              </div>
              <h2 style={{ marginTop: 12 }}>{mod.title}</h2>
              <p>{mod.desc}</p>
            </div>
            <div className="mem-hub-meta">
              <span>{mod.stat}</span>
              <span aria-hidden="true">↗</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
