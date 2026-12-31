import type { ReactNode } from 'react';
import { EXP_FILE_TYPES, EXP_JARVIS_PRESETS, EXP_OUTPUT_TYPES, EXP_PLUGINS_REGISTRY, EXP_SOCIAL_PLATFORMS, EXP_TEXT_CATEGORIES, EXP_WEBSITE_TYPES } from '../constants/catalog';
import type { BoardSession, NewNode } from '../services/session';
import { timeNow } from '../services/templates';
import type { Experiment, ExpNode } from '../types';

function Item({ title, note, mark = '＋', onClick }: { title: string; note?: string; mark?: string; onClick: () => void }) {
  return (
    <button type="button" className="exp-popover-item" onClick={onClick}>
      <div><strong>{title}</strong>{note !== undefined && <small>{note}</small>}</div>
      <span>{mark}</span>
    </button>
  );
}

export function Popover({ session, exp }: { session: BoardSession; exp: Experiment }) {
  const kind = session.popover;
  if (!kind) return null;
  const add = (node: NewNode) => void session.addNode(exp, node);
  const list = (items: ReactNode) => <div className="exp-popover-list">{items}</div>;
  const section = (label: string) => <div className="exp-popover-section">{label}</div>;
  const panel = (title: string, body: ReactNode, sub?: string) => (
    <div className="exp-popover">
      <div className="exp-popover-head">
        <strong>{title}</strong>
        <button type="button" className="exp-node-tool-btn" aria-label="Close" onClick={() => session.set({ popover: null })}>×</button>
      </div>
      {sub && <p className="exp-popover-sub">{sub}</p>}
      {body}
    </div>
  );

  switch (kind) {
    case 'context':
      return panel('CoLift Context Slices', list(session.context().map((slice) => (
        <Item key={slice.id} title={slice.title} note={slice.category} onClick={() => add({ type: 'contextNode', title: slice.title, status: 'Synced', sourceId: slice.id, category: slice.category, originalContent: slice.content, content: slice.content, modifiedLocally: false })} />
      ))), 'Pick an individual saved slice — edits stay local to this experiment.');
    case 'social':
      return panel('Social Media Signals', list(Object.entries(EXP_SOCIAL_PLATFORMS).map(([platform, config]) => (
        <button key={platform} type="button" className="exp-popover-item" onClick={() => add({ type: 'socialNode', title: `${platform} Signal`, platform, metrics: config.metrics, hook: config.hook, links: [config.defaultUrl] })}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="channel-dot" style={{ background: config.color }} />
            <div><strong>{platform}</strong><small>{config.metrics}</small></div>
          </div>
          <span>＋</span>
        </button>
      ))));
    case 'website':
      return panel('Website & URL', list(EXP_WEBSITE_TYPES.map((type) => (
        <Item key={type} title={type} note="Extract editable content & insights" onClick={() => add({ type: 'websiteNode', title: `${type} Reference`, pageType: type, url: 'https://colift.ai', content: 'Key messaging, positioning proof points, and CTA structure extracted from page.', insights: ['Clear above-the-fold headline', 'Direct conversion path'] })} />
      ))));
    case 'file':
      return panel('Upload Files', list(EXP_FILE_TYPES.map((type) => (
        <Item key={type} title={type} note="Local FileReader preview & parsing" onClick={() => add({ type: 'fileNode', title: `${type} Asset`, fileType: type, fileName: '', content: '' })} />
      ))));
    case 'note':
      return panel('Text & Notes', list(EXP_TEXT_CATEGORIES.map((category) => (
        <Item key={category} title={category} note="Editable Markdown note block" onClick={() => add({ type: 'textNode', title: `${category} Note`, category, content: '' })} />
      ))));
    case 'jarvis':
      return panel('Jarvis Agent Presets', list(EXP_JARVIS_PRESETS.map((preset) => (
        <Item key={preset.id} title={preset.name} note={`Default output: ${preset.defaultOutput}`} onClick={() => void session.addJarvis(exp, preset.id, (role) => `Initialized ${role}. Connect context cards to begin.`)} />
      ))), 'Spawn independent Jarvis nodes — each maintains isolated context & chat.');
    case 'plugin': {
      const plugin = (p: (typeof EXP_PLUGINS_REGISTRY)[number], note: string) => (
        <Item key={p.id} title={p.name} note={note} onClick={() => add({ type: 'pluginNode', title: p.name, pluginId: p.id, category: p.category, status: p.status === 'Connected' ? 'Ready' : 'Pending', connectionStatus: p.status, approvalRequired: p.approvalRequired, capability: p.capabilities[0], lastRun: 'Never', outputSummary: p.summary })} />
      );
      return panel('Plugins & Integrations', (
        <>
          {section('Operational (Connected)')}
          {list(EXP_PLUGINS_REGISTRY.filter((p) => p.status === 'Connected').map((p) => plugin(p, p.category + (p.approvalRequired ? ' · Approval gated' : ''))))}
          {section('Pending Integration')}
          {list(EXP_PLUGINS_REGISTRY.filter((p) => p.status !== 'Connected').map((p) => plugin(p, 'Pending · Transparently skipped')))}
        </>
      ));
    }
    case 'output': {
      const reusable = session.store.experiments.filter((other) => other.id !== exp.id).flatMap((other) => other.nodes.filter((n) => n.type === 'outputNode').map((node) => ({ name: other.name, node })));
      return panel('Output Blocks & Reuse', (
        <>
          {reusable.length > 0 && (
            <>
              {section('Import Previous Outputs')}
              {list(reusable.slice(0, 4).map(({ name, node }, i) => (
                <Item key={i} title={node.title} note={`From: ${name}`} mark="↓" onClick={() => {
                  const copy: Partial<ExpNode> = structuredClone(node);
                  delete copy.id;
                  delete copy.x;
                  delete copy.y;
                  add({ ...copy, type: node.type, title: `${node.title} (Imported)` });
                }} />
              )))}
            </>
          )}
          {section('14 Structured Output Types')}
          {list(EXP_OUTPUT_TYPES.map((type) => (
            <Item key={type} title={type} onClick={() => add({ type: 'outputNode', width: 350, title: `${type} (v1)`, outputType: type, activeVersion: 0, compareMode: false, versions: [{ label: 'v1', timestamp: timeNow(), content: `Draft ${type} — connect an upstream Jarvis node and click Regenerate to synthesize.` }] })} />
          )))}
        </>
      ));
    }
    default:
      return null;
  }
}
