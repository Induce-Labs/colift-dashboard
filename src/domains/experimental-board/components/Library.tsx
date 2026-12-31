import { useTheme } from '@/core/theme/useTheme';
import { EXP_TEMPLATES } from '../constants/catalog';
import type { BoardSession } from '../services/session';
import type { Experiment } from '../types';
import { ExpIcon } from './parts';

export function Library({ session }: { session: BoardSession }) {
  const theme = useTheme();
  const { filter, query, store } = session;
  let list = [...store.experiments].sort((a, b) => b.updatedAt - a.updatedAt);
  if (filter === 'recent') list = list.slice(0, 4);
  if (filter === 'saved') list = list.filter((e) => e.starred);
  const q = query.trim().toLowerCase();
  if (q) list = list.filter((e) => [e.name, e.description, e.category].join(' ').toLowerCase().includes(q));

  return (
    <div className="exp-app exp-overview" data-exp-theme={theme}>
      <section className="exp-hero-bar">
        <div>
          <span className="exp-hero-tagline">✦ CoLift Experimental Layer</span>
          <h2>Bring any context. Connect intelligence. Experiment without limits.</h2>
          <p>Combine selective CoLift Context, market signals, plugins, and independent Jarvis agents on an infinite node canvas.</p>
          <span className="exp-flow-pill">Context → Intelligence → Agentic Execution → Output → Iteration</span>
        </div>
        <div className="mem-actions">
          <button type="button" className="exp-btn exp-btn-primary" onClick={() => session.launch('blank', `Untitled Experiment ${store.experiments.length + 1}`)}>
            <ExpIcon name="plus" /><span>Create New Experiment</span>
          </button>
        </div>
      </section>

      <section aria-labelledby="exp-tpl-heading">
        <div className="exp-section-head">
          <h3 id="exp-tpl-heading">Experiment Templates</h3>
          <small>1-click starter graphs — 100% editable once opened</small>
        </div>
        <div className="exp-templates-grid">
          {EXP_TEMPLATES.map((template) => (
            <button key={template.id} type="button" className="exp-template-card" onClick={() => session.launch(template.id)}>
              <div>
                <div className="exp-template-top">
                  <span className="exp-template-cat">{template.category}</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <strong>{template.name}</strong>
                <p>{template.summary}</p>
              </div>
              <div className="exp-template-foot">
                <span>{template.nodeCount ? `${template.nodeCount} prewired nodes` : 'Empty onboarding canvas'}</span>
                <span>Launch</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="exp-lib-heading">
        <div className="exp-library-bar" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h3 id="exp-lib-heading" style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.015em' }}>Experiment Library</h3>
            <div className="seo-subtabs" role="tablist">
              {[['all', 'All'], ['recent', 'Recent'], ['saved', 'Saved']].map(([id, label]) => (
                <button key={id} type="button" className="seo-subtab" aria-selected={filter === id} onClick={() => session.set({ filter: id })}>{label}</button>
              ))}
            </div>
          </div>
          <div className="mem-search-wrap" style={{ maxWidth: 300 }}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"><circle cx="7.2" cy="7.2" r="4.5" /><path d="m10.6 10.6 2.9 2.9" /></svg>
            <input type="search" className="mem-search" placeholder="Search experiments…" value={query} onChange={(event) => session.set({ query: event.target.value })} />
          </div>
        </div>

        <div className="exp-cards-grid">
          {list.map((exp) => <Card key={exp.id} exp={exp} session={session} />)}
          {!list.length && (
            <div className="empty" style={{ gridColumn: '1/-1' }}><h2>No matching experiments</h2><p>Create a new blank experiment or launch one of the 6 templates above.</p></div>
          )}
        </div>
      </section>
    </div>
  );
}

function Card({ exp, session }: { exp: Experiment; session: BoardSession }) {
  const count = (type: string) => exp.nodes.filter((n) => n.type === type).length;
  return (
    <article className="exp-card">
      <div className="exp-schematic" title={`Open ${exp.name}`} onClick={() => session.open(exp.id)}>
        <Schematic exp={exp} />
        <button type="button" className={`exp-card-star ${exp.starred ? 'is-starred' : ''}`} aria-label="Save experiment" onClick={(event) => { event.stopPropagation(); session.toggleStar(exp.id); }}>
          {exp.starred ? '★' : '☆'}
        </button>
      </div>
      <div className="exp-card-body">
        <div className="exp-card-title-row">
          <a className="exp-card-title" onClick={() => session.open(exp.id)}>{exp.name}</a>
          <span className="exp-template-cat">{exp.category || 'Custom'}</span>
        </div>
        <p className="exp-card-desc">{exp.description}</p>
        <div className="exp-card-metrics">
          <span className="exp-metric-pill">{exp.nodes.length - count('experimentGroupNode')} Nodes</span>
          <span className="exp-metric-pill">{count('jarvisNode')} Jarvis</span>
          <span className="exp-metric-pill">{count('outputNode')} Outputs</span>
        </div>
      </div>
      <div className="exp-card-foot">
        <span className="exp-card-updated">{exp.updatedLabel || 'Just now'}</span>
        <div className="mem-actions">
          <button type="button" className="exp-btn exp-btn-sm" onClick={() => { const next = prompt('Rename experiment:', exp.name); if (next?.trim()) session.rename(exp.id, next.trim()); }}>Rename</button>
          <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.duplicate(exp.id)}>Duplicate</button>
          <button type="button" className="exp-btn exp-btn-sm exp-btn-danger" aria-label={`Delete ${exp.name}`} onClick={() => session.remove(exp.id)}>×</button>
        </div>
      </div>
    </article>
  );
}

/** A thumbnail of the graph. */
function Schematic({ exp }: { exp: Experiment }) {
  if (!exp.nodes.length) {
    return (
      <svg viewBox="0 0 280 112" aria-hidden="true"><rect x="92" y="34" width="96" height="44" rx="8" fill="#ffffff" stroke="#d4d4d8" strokeDasharray="3 3" /><text x="140" y="60" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="monospace">Blank canvas</text></svg>
    );
  }
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const n of exp.nodes) {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + (n.width || 270));
    maxY = Math.max(maxY, n.y + (n.height || 170));
  }
  const spanW = Math.max(300, maxX - minX);
  const spanH = Math.max(180, maxY - minY);
  const s = Math.min(248 / spanW, 86 / spanH);
  const ox = (280 - spanW * s) / 2 - minX * s;
  const oy = (112 - spanH * s) / 2 - minY * s;
  const byId = new Map(exp.nodes.map((n) => [n.id, n]));
  const f = (value: number) => value.toFixed(1);

  return (
    <svg viewBox="0 0 280 112" aria-hidden="true">
      {exp.edges.map((edge) => {
        const a = byId.get(edge.source);
        const b = byId.get(edge.target);
        if (!a || !b) return null;
        const x1 = (a.x + (a.width || 270)) * s + ox;
        const y1 = (a.y + (a.height || 170) / 2) * s + oy;
        const x2 = b.x * s + ox;
        const y2 = (b.y + (b.height || 170) / 2) * s + oy;
        const mx = f((x1 + x2) / 2);
        return <path key={edge.id} d={`M${f(x1)} ${f(y1)} C${mx} ${f(y1)}, ${mx} ${f(y2)}, ${f(x2)} ${f(y2)}`} fill="none" stroke="#c0c0c0" strokeWidth="1.2" />;
      })}
      {exp.nodes.map((n) => {
        const box = { x: f(n.x * s + ox), y: f(n.y * s + oy), width: f(Math.max(14, (n.width || 270) * s)), height: f(Math.max(10, (n.height || 170) * s)) };
        if (n.type === 'experimentGroupNode') return <rect key={n.id} {...box} rx="5" fill="rgba(94,145,186,0.06)" stroke="#94a3b8" strokeDasharray="3 2" />;
        const fill = n.type === 'jarvisNode' ? '#111111' : n.type === 'outputNode' ? '#eff6ff' : '#ffffff';
        const stroke = n.type === 'jarvisNode' ? '#111111' : n.type === 'outputNode' ? '#93c5fd' : '#d4d4d8';
        return <rect key={n.id} {...box} rx="3" fill={fill} stroke={stroke} strokeWidth="1" />;
      })}
    </svg>
  );
}
