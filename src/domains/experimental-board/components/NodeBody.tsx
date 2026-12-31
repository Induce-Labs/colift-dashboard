// The content of each card type.
import type { ChangeEvent } from 'react';
import { useRef } from 'react';
import { uid } from '@/shared/lib/storage';
import { EXP_EXECUTION_STAGES, EXP_JARVIS_PRESETS, EXP_OUTPUT_TYPES, EXP_PLUGINS_REGISTRY, EXP_SOCIAL_PLATFORMS, EXP_TEXT_CATEGORIES } from '../constants/catalog';
import { resolveUpstream } from '../services/engine';
import { downloadTextFile, type BoardSession } from '../services/session';
import { timeNow } from '../services/templates';
import type { Experiment, ExpNode } from '../types';
import { ChatLog, ExpIcon, SourceChips } from './parts';

interface Props { session: BoardSession; exp: Experiment; node: ExpNode }

const presetFor = (role?: string) => EXP_JARVIS_PRESETS.find((p) => p.role === role) ?? EXP_JARVIS_PRESETS[0]!;

export function badgeFor(node: ExpNode): string {
  switch (node.type) {
    case 'contextNode': return 'Context';
    case 'socialNode': return node.platform || 'Social';
    case 'websiteNode': return node.pageType || 'URL';
    case 'fileNode': return node.fileType || 'File';
    case 'textNode': return node.category || 'Note';
    case 'voiceNode': return 'Voice';
    case 'pluginNode': return node.category || 'Plugin';
    case 'jarvisNode': return `✦ ${presetFor(node.role).role}`;
    default: return node.outputType || 'Output';
  }
}

export function NodeBody(props: Props) {
  switch (props.node.type) {
    case 'contextNode': return <Context {...props} />;
    case 'socialNode': return <Social {...props} />;
    case 'websiteNode': return <Website {...props} />;
    case 'fileNode': return <FileCard {...props} />;
    case 'textNode': return <Text {...props} />;
    case 'voiceNode': return <Voice {...props} />;
    case 'pluginNode': return <Plugin {...props} />;
    case 'jarvisNode': return <Jarvis {...props} />;
    default: return <Output {...props} />;
  }
}

/** Typing saves as you go, without adding undo steps. */
function edit({ session, exp, node }: Props, key: 'content' | 'hook' | 'url' | 'category' | 'transcript' | 'capability' | 'outputType' | 'prompt') {
  return {
    value: node[key] ?? '',
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      node[key] = event.target.value;
      if (node.type === 'contextNode' && key === 'content') node.modifiedLocally = node.content !== node.originalContent;
      session.commit(exp, { recordUndo: false });
    },
  };
}

/** Applies a change, then records it the way the original board did. */
function change({ session, exp }: Props, apply: () => void) {
  apply();
  session.commit(exp);
}

function Context(props: Props) {
  const { session, node } = props;
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <span className="exp-source-chip">{node.category || 'CoLift Context'}</span>
        <span className="exp-mono" style={{ fontSize: 10, color: 'var(--exp-text-muted)' }}>Selective slice</span>
      </div>
      {node.modifiedLocally && (
        <div className="exp-local-mod">
          <span>Modified locally · original preserved</span>
          <button type="button" className="exp-btn exp-btn-sm" onClick={() => { change(props, () => { node.content = node.originalContent; node.modifiedLocally = false; }); session.showToast('Restored original CoLift Context'); }}>Reset</button>
        </div>
      )}
      <textarea className="exp-node-textarea" rows={3} {...edit(props, 'content')} />
    </>
  );
}

function Social(props: Props) {
  const { node } = props;
  const platform = EXP_SOCIAL_PLATFORMS[node.platform ?? ''] ?? EXP_SOCIAL_PLATFORMS.LinkedIn!;
  const addLink = () => {
    const url = prompt('Add another social URL to this box:', 'https://');
    if (url?.trim()) change(props, () => { node.links = [...(node.links ?? []), url.trim()]; });
  };
  return (
    <>
      <div className="exp-social-strip" style={{ '--platform-color': platform.color } as React.CSSProperties}>
        <strong style={{ fontSize: 11.5, color: platform.color }}>{node.platform}</strong>
        <span className="exp-social-metrics">{node.metrics || platform.metrics}</span>
      </div>
      <textarea className="exp-node-textarea" rows={2} placeholder="Extracted hook or angle…" {...edit(props, 'hook')} />
      <div className="exp-social-links">
        {(node.links ?? []).map((link, index) => (
          <div key={index} className="exp-social-link-row">
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{link}</span>
            <button type="button" className="exp-node-tool-btn" onClick={() => change(props, () => { node.links = node.links!.filter((_, i) => i !== index); })}>×</button>
          </div>
        ))}
      </div>
      <button type="button" className="exp-btn exp-btn-sm" onClick={addLink}>＋ Group another link</button>
    </>
  );
}

function Website(props: Props) {
  const { node } = props;
  return (
    <>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <input className="exp-node-input exp-mono" placeholder="https://…" {...edit(props, 'url')} />
        {node.url && <a className="exp-btn exp-btn-sm" href={node.url} target="_blank" rel="noopener noreferrer" title="Open URL">↗</a>}
      </div>
      <textarea className="exp-node-textarea" rows={2} placeholder="Extracted page content…" {...edit(props, 'content')} />
      {Boolean(node.insights?.length) && (
        <div style={{ display: 'grid', gap: 3, fontSize: 11, color: 'var(--exp-text-sec)' }}>{node.insights!.map((insight, i) => <span key={i}>• {insight}</span>)}</div>
      )}
    </>
  );
}

function FileCard(props: Props) {
  const { session, node } = props;
  const upload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    session.patch(node, { fileName: file.name });
    const finish = (content: string, previewUrl: string) => change(props, () => {
      Object.assign(node, { content, previewUrl, status: 'Synced' });
    });
    const reader = new FileReader();
    if (file.type.startsWith('image/')) {
      reader.onload = () => finish(`Image uploaded (${Math.round(file.size / 1024)} KB) — ready as visual context.`, String(reader.result));
      reader.readAsDataURL(file);
    } else if (/\.(txt|csv|md|json)$/i.test(file.name)) {
      reader.onload = () => finish(String(reader.result).slice(0, 1200), '');
      reader.readAsText(file);
    } else {
      finish(`Attached ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB). Extracted key document sections ready for Jarvis.`, '');
    }
  };
  return (
    <>
      <label className="exp-file-drop">
        <span>{node.fileName || `Upload ${node.fileType || 'File'}`}</span>
        <span className="exp-mono" style={{ fontSize: 10 }}>Browse</span>
        <input type="file" accept=".txt,.csv,.md,.json,.pdf,.doc,.docx,.ppt,.pptx,image/*" onChange={upload} />
      </label>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {node.previewUrl && <img className="exp-file-thumb" src={node.previewUrl} alt={node.fileName || 'Uploaded image'} />}
      <textarea className="exp-node-textarea" rows={3} placeholder="Extracted text or file notes…" {...edit(props, 'content')} />
    </>
  );
}

function Text(props: Props) {
  const { node } = props;
  const insert = (snippet: string) => change(props, () => { node.content = (node.content ?? '') + snippet; });
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <select className="exp-node-select" style={{ maxWidth: 140 }} {...edit(props, 'category')}>{EXP_TEXT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <div className="exp-md-bar">
          <button type="button" className="exp-md-btn" title="Bold" onClick={() => insert(' **bold insight**')}>B</button>
          <button type="button" className="exp-md-btn" title="Heading" onClick={() => insert('\n## Section')}>H</button>
          <button type="button" className="exp-md-btn" title="Bullet" onClick={() => insert('\n• Key point')}>•</button>
          <button type="button" className="exp-md-btn" title="Checklist" onClick={() => insert('\n- [ ] Action item')}>☑</button>
        </div>
      </div>
      <textarea className="exp-node-textarea" rows={4} placeholder="Write ideas, hypotheses, or constraints…" {...edit(props, 'content')} />
    </>
  );
}

function Voice(props: Props) {
  const { session, exp, node } = props;
  const recording = session.recording === node.id;
  return (
    <>
      <div className={`exp-voice-bar ${recording ? 'is-recording' : ''}`}>
        <div className="exp-voice-waves" aria-hidden="true"><i /><i /><i /><i /></div>
        <button type="button" className={`exp-btn exp-btn-sm ${recording ? 'exp-btn-danger' : 'exp-btn-primary'}`} onClick={() => session.toggleVoice(exp, node)}>{recording ? '■ Stop' : '● Record voice'}</button>
      </div>
      <textarea className="exp-node-textarea" rows={3} placeholder="Spoken thoughts transcribe here as editable text context…" {...edit(props, 'transcript')} />
    </>
  );
}

function Plugin(props: Props) {
  const { node } = props;
  const registry = EXP_PLUGINS_REGISTRY.find((p) => p.id === node.pluginId) ?? EXP_PLUGINS_REGISTRY[0]!;
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        <span className={`exp-status-pill ${node.connectionStatus === 'Connected' ? 'exp-status--synced' : 'exp-status--pending'}`}>{node.connectionStatus}</span>
        {node.approvalRequired && <span className="exp-status-pill exp-status--pending">Approval gated</span>}
      </div>
      <select className="exp-node-select" {...edit(props, 'capability')}>{registry.capabilities.map((c) => <option key={c}>{c}</option>)}</select>
      <div style={{ fontSize: 11, color: 'var(--exp-text-sec)' }}>{node.outputSummary || registry.summary}</div>
      <div className="exp-mono" style={{ fontSize: 10, color: 'var(--exp-text-muted)' }}>Last run: {node.lastRun || 'Never'}</div>
    </>
  );
}

function Jarvis(props: Props) {
  const { session, exp, node } = props;
  const upstream = resolveUpstream(node.id, exp.nodes, exp.edges);
  const stage = node.stageIndex ?? -1;
  const running = session.runningJarvis === node.id && stage >= 0;
  const percent = running ? Math.round(((stage + 1) / EXP_EXECUTION_STAGES.length) * 100) : 0;
  const approval = node.approvalPending;
  const nextIdea = () => {
    const prompts = presetFor(node.role).quickPrompts;
    change(props, () => { node.prompt = prompts[(prompts.indexOf(node.prompt ?? '') + 1) % prompts.length]; });
  };
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
        <span className="exp-mono" style={{ fontSize: 10.5, color: 'var(--exp-text-sec)' }}>{upstream.inputs.length} context · {upstream.plugins.length} plugins</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <label className="ck-switch" style={{ fontSize: 10.5, color: 'var(--exp-text-sec)' }}>
            <input type="checkbox" checked={Boolean(node.autoPlugins)} onChange={(event) => change(props, () => { node.autoPlugins = event.target.checked; })} />
            <span>Auto plugins</span>
          </label>
          <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.set({ modal: { type: 'jarvis', nodeId: node.id } })}>Expand</button>
        </div>
      </div>
      {upstream.inputs.length || upstream.plugins.length ? (
        <div className="exp-jarvis-sources"><SourceChips inputs={upstream.inputs.slice(0, 4)} plugins={upstream.plugins} /></div>
      ) : (
        <div style={{ fontSize: 11, color: 'var(--exp-text-muted)' }}>Wire context or plugin nodes into the left handle to feed Jarvis.</div>
      )}
      {running && (
        <div className="exp-stage-box">
          <div className="exp-stage-row"><span>{EXP_EXECUTION_STAGES[stage]}…</span><span>{percent}%</span></div>
          <div className="exp-stage-track"><div className="exp-stage-fill" style={{ width: `${percent}%` }} /></div>
        </div>
      )}
      {approval && (
        <div className="exp-approval-box">
          <strong>⚠ Approval Required · {approval.pluginName}</strong>
          <span style={{ fontSize: 11 }}>{approval.reason}</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="exp-btn exp-btn-sm exp-btn-primary" onClick={() => void session.run(exp, node, { prompt: approval.promptText, regenerate: approval.regenerateOutputId, approved: true })}>Approve & Execute</button>
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => change(props, () => { node.approvalPending = null; node.status = 'Ready'; node.messages = [...(node.messages ?? []), { sender: 'Jarvis', text: 'External action cancelled by user.' }]; })}>Cancel</button>
          </div>
        </div>
      )}
      <ChatLog messages={(node.messages ?? []).slice(-3)} />
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <select className="exp-node-select" style={{ maxWidth: 146 }} title="Target output block type" {...edit(props, 'outputType')}>{EXP_OUTPUT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        <button type="button" className="exp-btn exp-btn-sm" title="Fill preset prompt" onClick={nextIdea}>✦ Idea</button>
      </div>
      <div className="exp-jarvis-prompt-row">
        <input className="exp-node-input" placeholder="Instruct Jarvis…" {...edit(props, 'prompt')} />
        <button type="button" className="exp-btn exp-btn-sm exp-btn-primary" disabled={running} onClick={() => void session.run(exp, node)}><ExpIcon name="play" /><span>Run</span></button>
      </div>
    </>
  );
}

function Output(props: Props) {
  const { session, exp, node } = props;
  const editor = useRef<HTMLTextAreaElement>(null);
  const versions = node.versions ?? [{ label: 'v1', timestamp: timeNow(), content: '' }];
  const index = Math.min(node.activeVersion || 0, versions.length - 1);
  const current = versions[index]!;
  const previous = index > 0 ? versions[index - 1] : null;
  const content = node.versions?.[node.activeVersion || 0]?.content || '';

  const saveEdit = () => {
    const version = node.versions?.[node.activeVersion || 0];
    session.set({ editingOutput: null });
    change(props, () => { if (version && editor.current) version.content = editor.current.value; });
  };

  const regenerate = () => {
    const incoming = exp.edges.find((e) => e.target === node.id);
    const jarvis = exp.nodes.find((n) => n.id === (node.sourceJarvisId || incoming?.source) && n.type === 'jarvisNode') ?? exp.nodes.find((n) => n.type === 'jarvisNode');
    if (!jarvis) return session.showToast('Connect a Jarvis node to regenerate');
    void session.run(exp, jarvis, { regenerate: node.id });
  };

  const variation = () => {
    const copy = structuredClone(node);
    const version = copy.versions?.[copy.activeVersion || 0];
    if (version) version.content = `Variation B (Contrarian Angle):\n\n${version.content}`;
    const created = session.addNode(exp, { ...copy, x: node.x, y: node.y + (node.height || 275) + 26, title: `${node.outputType || 'Output'} · Variation B` });
    if (node.sourceJarvisId) {
      exp.edges.push({ id: 'e-' + uid().slice(0, 7), source: node.sourceJarvisId, target: created.id });
      session.commit(exp, { recordUndo: false });
    }
  };

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
        <span className="exp-source-chip">{node.outputType || 'Output'}</span>
        <span className="exp-mono" style={{ fontSize: 10, color: 'var(--exp-text-muted)' }}>{current.label} · {current.timestamp} ({versions.length} ver)</span>
      </div>
      {Boolean(node.chartData?.length) && (
        <div className="exp-chart-bars">
          {node.chartData!.map((bar, i) => (
            <div key={i} className="exp-bar-row">
              <span>{bar.label}</span>
              <div className="exp-bar-track"><div className={`exp-bar-fill ${bar.predicted ? 'exp-bar-fill--pred' : ''}`} style={{ width: `${Math.min(100, bar.value)}%` }} /></div>
              <span style={{ textAlign: 'right' }}>{bar.display}</span>
            </div>
          ))}
        </div>
      )}
      {session.editingOutput === node.id ? (
        <>
          <textarea ref={editor} className="exp-node-textarea" rows={5} defaultValue={current.content} />
          <button type="button" className="exp-btn exp-btn-sm exp-btn-primary" onClick={saveEdit}>Done editing</button>
        </>
      ) : node.compareMode && previous ? (
        <div className="exp-output-compare">
          {[[previous, 'Previous'] as const, [current, 'Current'] as const].map(([version, label]) => (
            <div key={label}><strong className="exp-mono" style={{ fontSize: 10 }}>{version.label} ({label})</strong>{'\n'}{version.content}</div>
          ))}
        </div>
      ) : (
        <div className="exp-output-content">{current.content}</div>
      )}
      <div className="exp-output-actions">
        <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.set({ editingOutput: session.editingOutput === node.id ? null : node.id })}>Edit</button>
        <button type="button" className="exp-btn exp-btn-sm" onClick={regenerate}>Regenerate</button>
        {previous && <button type="button" className="exp-btn exp-btn-sm" onClick={() => { session.patch(node, { compareMode: !node.compareMode }); session.emit(); }}>{node.compareMode ? 'Single' : 'Compare'}</button>}
        <button type="button" className="exp-btn exp-btn-sm" onClick={variation}>Variation</button>
        <button type="button" className="exp-btn exp-btn-sm" onClick={() => { navigator.clipboard?.writeText(content).catch(() => {}); session.showToast('Copied output to clipboard'); }}>Copy</button>
        <button type="button" className="exp-btn exp-btn-sm" onClick={() => { downloadTextFile(`${node.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`, `# ${node.title}\n\n${content}`, 'text/markdown'); session.showToast('Exported Markdown file'); }}>.md</button>
        <button type="button" className="exp-btn exp-btn-sm" onClick={() => { session.saveToContext(node.title, content, 'Custom', ['experimental', 'output']); session.showToast('Saved output to CoLift Company Knowledge'); }}>Save to Context</button>
      </div>
    </>
  );
}
