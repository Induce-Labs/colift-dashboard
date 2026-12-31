import { useRef, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { uid } from '@/shared/lib/storage';
import { EXP_JARVIS_PRESETS, EXP_TEMPLATES } from '../constants/catalog';
import { resolveUpstream } from '../services/engine';
import { downloadTextFile, type BoardSession } from '../services/session';
import { timeNow } from '../services/templates';
import type { Experiment, ExpNode, Metadata } from '../types';
import { ChatLog, SourceChips } from './parts';

type Props = { session: BoardSession; exp: Experiment };

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const fields = (form: HTMLFormElement) => Object.fromEntries(new FormData(form)) as Metadata;

export function Overlays({ session, exp }: Props) {
  if (session.drawer === 'hypothesis') return <Drawer session={session} exp={exp} />;
  const modal = session.modal;
  if (modal === 'share') return <Share session={session} exp={exp} />;
  if (modal === 'export') return <Export session={session} exp={exp} />;
  if (modal === 'templates') {
    return (
      <Dialog session={session} label="Explore templates" title="Explore Templates">
        <div className="exp-popover-list">
          {EXP_TEMPLATES.filter((t) => t.id !== 'blank').map((t) => (
            <button key={t.id} type="button" className="exp-popover-item" onClick={() => session.loadTemplate(exp, t.id)}>
              <div><strong>{t.name}</strong><small>{t.summary}</small></div>
              <span>Load ↗</span>
            </button>
          ))}
        </div>
      </Dialog>
    );
  }
  if (modal && typeof modal === 'object') {
    const node = exp.nodes.find((n) => n.id === modal.nodeId);
    if (node) return <Conversation session={session} exp={exp} node={node} />;
  }
  return null;
}

const dismiss = (session: BoardSession) => session.set({ drawer: null, modal: null });
const backdrop = (session: BoardSession) => (event: MouseEvent) => {
  if (event.target === event.currentTarget) dismiss(session);
};

function Dialog({ session, label, title, children }: { session: BoardSession; label: string; title: string; children: ReactNode }) {
  return (
    <div className="exp-modal-overlay" onClick={backdrop(session)}>
      <div className="exp-modal" role="dialog" aria-label={label}>
        <div className="exp-popover-head">
          <strong>{title}</strong>
          <button type="button" className="exp-btn exp-btn-sm" onClick={() => dismiss(session)}>Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}

const METADATA_FIELDS = [
  ['objective', 'Experiment Objective', 0],
  ['hypothesis', 'Hypothesis', 2],
  ['targetAudience', 'Target Audience', 0],
  ['successMetric', 'Success Metric', 0],
  ['measuredBaseline', 'Measured Baseline', 0],
  ['expectedOutcome', 'Expected Outcome (Predicted)', 0],
  ['actualOutcome', 'Actual Measured Outcome', 0],
  ['learnings', 'Validated Learnings', 3],
] as const;

function Drawer({ session, exp }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const metadata = exp.metadata || {};
  const versions = exp.versions ?? [];

  const saveMetadata = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = fields(event.currentTarget);
    session.patch(exp, { metadata: next });
    session.commit(exp);
    session.showToast('Saved experiment hypothesis & metrics');
  };

  const saveLearnings = () => {
    if (form.current) session.patch(exp, { metadata: fields(form.current) });
    const m = exp.metadata;
    const summary = `Experiment: ${exp.name}\nHypothesis: ${m.hypothesis || 'N/A'}\nBaseline: ${m.measuredBaseline || 'N/A'}\nMeasured Outcome: ${m.actualOutcome || m.expectedOutcome || 'Pending'}\nLearnings: ${m.learnings || 'Captured from Experimental Layer.'}`;
    session.saveToContext(`Learning · ${exp.name}`, summary, 'Proof & Case Studies', ['learning', 'experimental']);
    session.commit(exp);
    session.showToast('Saved Experiment Learnings to CoLift Context');
  };

  const saveSnapshot = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const label = fields(event.currentTarget).label?.trim();
    if (!label) return;
    session.patch(exp, { versions: [{ id: 'ver-' + uid().slice(0, 6), label, timestamp: 'Today · ' + timeNow(), nodes: structuredClone(exp.nodes), edges: structuredClone(exp.edges), metadata: structuredClone(exp.metadata) }, ...versions] });
    event.currentTarget.reset();
    session.commit(exp, { recordUndo: false });
    session.showToast(`Saved version snapshot “${label}”`);
  };

  const restore = (index: number) => {
    const snapshot = versions[index];
    if (!snapshot) return;
    session.pushUndo(exp);
    session.patch(exp, { nodes: structuredClone(snapshot.nodes), edges: structuredClone(snapshot.edges), metadata: structuredClone(snapshot.metadata || exp.metadata) });
    session.set({ drawer: null });
    session.commit(exp, { recordUndo: false });
    session.showToast(`Restored snapshot “${snapshot.label}”`);
  };

  return (
    <div className="exp-drawer-overlay" onClick={backdrop(session)}>
      <aside className="exp-drawer" role="dialog" aria-label="Hypothesis and Versions">
        <div className="exp-drawer-head">
          <h3>Hypothesis & Versions</h3>
          <button type="button" className="exp-btn exp-btn-sm" onClick={() => dismiss(session)}>Close</button>
        </div>
        <div style={{ padding: '10px 16px 0' }}>
          <div className="seo-subtabs">
            <button type="button" className="seo-subtab" aria-selected={session.drawerTab === 'hypothesis'} onClick={() => session.set({ drawerTab: 'hypothesis' })}>Hypothesis & Results</button>
            <button type="button" className="seo-subtab" aria-selected={session.drawerTab === 'versions'} onClick={() => session.set({ drawerTab: 'versions' })}>Versions ({versions.length})</button>
          </div>
        </div>
        <div className="exp-drawer-body">
          {session.drawerTab === 'hypothesis' ? (
            <form ref={form} key={JSON.stringify(metadata)} style={{ display: 'grid', gap: 10 }} onSubmit={saveMetadata}>
              {METADATA_FIELDS.map(([name, label, rows]) => (
                <label key={name} className="mem-field">{label}
                  {rows ? (
                    <textarea className="exp-node-textarea" name={name} rows={rows} defaultValue={metadata[name] ?? ''} placeholder={name === 'learnings' ? 'Capture what worked or failed to feed back into CoLift Context…' : undefined} />
                  ) : (
                    <input className="exp-node-input" name={name} defaultValue={metadata[name] ?? ''} />
                  )}
                </label>
              ))}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="submit" className="exp-btn exp-btn-primary">Save metadata</button>
                <button type="button" className="exp-btn" onClick={saveLearnings}>Save Experiment Learnings to CoLift Context</button>
              </div>
            </form>
          ) : (
            <>
              <form style={{ display: 'flex', gap: 6 }} onSubmit={saveSnapshot}>
                <input className="exp-node-input" name="label" placeholder="Snapshot label (e.g. Before Variant B)" required />
                <button type="submit" className="exp-btn exp-btn-primary">Save snapshot</button>
              </form>
              <div className="exp-popover-list">
                {versions.map((version, index) => (
                  <div key={version.id} className="exp-popover-item">
                    <div>
                      <strong>{version.label}</strong>
                      <small>{version.timestamp} · {version.nodes.length} nodes</small>
                    </div>
                    <button type="button" className="exp-btn exp-btn-sm" onClick={() => restore(index)}>Restore</button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

function Share({ session, exp }: Props) {
  const url = `https://app.colift.ai/experimental/${exp.id}?access=${session.sharePermission.toLowerCase()}`;
  return (
    <Dialog session={session} label="Share experiment" title="Share Experiment">
      <label className="mem-field">Link permission scope
        <select className="exp-node-select" value={session.sharePermission} onChange={(event) => session.set({ sharePermission: event.target.value })}>
          {['Viewer', 'Commenter', 'Editor'].map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      <div style={{ display: 'flex', gap: 8 }}>
        <input className="exp-node-input exp-mono" readOnly value={url} />
        <button type="button" className="exp-btn exp-btn-primary" onClick={() => { navigator.clipboard?.writeText(url).catch(() => {}); session.showToast(`Copied ${session.sharePermission} share link`); }}>Copy link</button>
      </div>
    </Dialog>
  );
}

function Export({ session, exp }: Props) {
  const exportMarkdown = () => {
    const m = exp.metadata || {};
    const markdown = [
      `# ${exp.name}`,
      '',
      `**Objective:** ${m.objective || '—'}`,
      `**Hypothesis:** ${m.hypothesis || '—'}`,
      `**Measured Baseline:** ${m.measuredBaseline || '—'}`,
      `**Expected Outcome (Predicted):** ${m.expectedOutcome || '—'}`,
      `**Actual Outcome:** ${m.actualOutcome || '—'}`,
      `**Validated Learnings:** ${m.learnings || '—'}`,
      '',
      '## Generated Outputs',
      ...exp.nodes.filter((n) => n.type === 'outputNode').map((o) => `### ${o.title}\n\n${o.versions?.[o.activeVersion || 0]?.content || ''}\n`),
    ].join('\n');
    downloadTextFile(`${slug(exp.name)}-brief.md`, markdown, 'text/markdown');
    session.set({ modal: null });
    session.showToast('Exported Markdown Strategy Brief');
  };
  const exportJson = () => {
    downloadTextFile(`${slug(exp.name)}-graph.json`, JSON.stringify(exp, null, 2), 'application/json');
    session.set({ modal: null });
    session.showToast('Exported JSON Graph Snapshot');
  };
  return (
    <Dialog session={session} label="Export experiment" title="Export Experiment">
      <p className="exp-popover-sub">Export a clean Markdown strategy brief or a complete JSON graph snapshot for backup or reuse.</p>
      <div style={{ display: 'grid', gap: 8 }}>
        <button type="button" className="exp-popover-item" onClick={exportMarkdown}><div><strong>Markdown Strategy Brief (.md)</strong><small>Includes hypothesis, connected context, and all generated outputs</small></div><span>Download ↓</span></button>
        <button type="button" className="exp-popover-item" onClick={exportJson}><div><strong>Full Graph Snapshot (.json)</strong><small>Complete nodes, edges, viewport, metadata, and version history</small></div><span>Download ↓</span></button>
      </div>
    </Dialog>
  );
}

function Conversation({ session, exp, node }: Props & { node: ExpNode }) {
  const input = useRef<HTMLInputElement>(null);
  const upstream = resolveUpstream(node.id, exp.nodes, exp.edges);
  const preset = EXP_JARVIS_PRESETS.find((p) => p.role === node.role) ?? EXP_JARVIS_PRESETS[0]!;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = input.current?.value.trim();
    if (!value) return;
    session.set({ modal: null });
    void session.run(exp, node, { prompt: value });
  };
  return (
    <Dialog session={session} label="Jarvis expanded conversation" title={`✦ ${node.title}`}>
      <div className="exp-jarvis-sources"><SourceChips inputs={upstream.inputs} plugins={upstream.plugins} /></div>
      <ChatLog messages={node.messages ?? []} style={{ maxHeight: 260 }} />
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {preset.quickPrompts.map((q) => (
          <button key={q} type="button" className="exp-btn exp-btn-sm" onClick={() => { if (input.current) { input.current.value = q; input.current.focus(); } }}>{q}</button>
        ))}
      </div>
      <form style={{ display: 'flex', gap: 8 }} onSubmit={submit}>
        <input ref={input} className="exp-node-input" name="prompt" defaultValue={node.prompt ?? ''} placeholder="Instruct Jarvis…" required />
        <button type="submit" className="exp-btn exp-btn-primary">Run Jarvis</button>
      </form>
    </Dialog>
  );
}
