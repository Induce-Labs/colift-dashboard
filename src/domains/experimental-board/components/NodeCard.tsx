import type { PointerEvent } from 'react';
import type { BoardSession } from '../services/session';
import type { Experiment, ExpNode } from '../types';
import { NodeBody, badgeFor } from './NodeBody';

interface Props {
  session: BoardSession;
  exp: Experiment;
  node: ExpNode;
  wiring: boolean;
  onDrag: (event: PointerEvent, node: ExpNode) => void;
  onResize: (event: PointerEvent, node: ExpNode) => void;
  onWire: (event: PointerEvent, node: ExpNode) => void;
}

function TitleInput({ session, exp, node }: Pick<Props, 'session' | 'exp' | 'node'>) {
  const commit = (value: string) => {
    if (session.editingTitle !== node.id) return;
    session.patch(session, { editingTitle: null });
    if (value.trim()) {
      session.patch(node, { title: value.trim() });
      session.commit(exp);
    } else session.emit();
  };
  return (
    <input
      className="exp-node-title-input"
      defaultValue={node.title}
      autoFocus
      onFocus={(event) => event.target.select()}
      onBlur={(event) => commit(event.target.value)}
      onKeyDown={(event) => { if (event.key === 'Enter') commit(event.currentTarget.value); }}
    />
  );
}

export function NodeCard({ session, exp, node, wiring, onDrag, onResize, onWire }: Props) {
  const selected = session.selected.has(node.id);
  const editing = session.editingTitle === node.id;
  const rename = () => session.set({ editingTitle: node.id });
  const remove = () => session.deleteNode(exp, node.id);

  if (node.type === 'experimentGroupNode') {
    const cycle = ['Draft', 'Running', 'Iterating', 'Validated'];
    return (
      <div className={`exp-node exp-node--experimentGroupNode ${selected ? 'is-selected' : ''}`} data-node-id={node.id} style={{ left: node.x, top: node.y, width: node.width || 520, height: node.height || 340 }}>
        <div className="exp-group-head" onPointerDown={(event) => onDrag(event, node)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            {editing ? <TitleInput session={session} exp={exp} node={node} /> : <strong className="exp-node-title" style={{ fontSize: 13 }} onDoubleClick={rename}>{node.title}</strong>}
            <button type="button" className="exp-group-status" title="Click to cycle status" onClick={() => { session.patch(node, { status: cycle[(cycle.indexOf(node.status ?? '') + 1) % cycle.length] }); session.commit(exp); }}>
              {node.status || 'Draft'}
            </button>
          </div>
          <div className="mem-actions">
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.duplicateGroup(exp, node)}>Duplicate Group</button>
            <button type="button" className="exp-btn exp-btn-sm exp-btn-danger" aria-label="Delete group" onClick={remove}>×</button>
          </div>
        </div>
        <div className="exp-group-meta">
          <span>{node.hypothesis}</span>
          <span className="exp-mono">{node.result}</span>
        </div>
        <span className="exp-resizer" title="Resize group" onPointerDown={(event) => onResize(event, node)} />
      </div>
    );
  }

  const isJarvis = node.type === 'jarvisNode';
  const hasIn = isJarvis || node.type === 'outputNode';
  const status = node.status || 'Ready';

  const duplicate = () => {
    session.addNode(exp, { ...structuredClone(node), x: node.x + 32, y: node.y + 32, title: `${node.title} (Copy)` });
  };

  return (
    <div
      className={`exp-node exp-node--${node.type} ${selected ? 'is-selected' : ''} ${session.reading.has(node.id) ? 'is-reading' : ''} ${session.revealed === node.id ? 'is-output-reveal' : ''}`}
      data-node-id={node.id}
      style={{ left: node.x, top: node.y, width: node.width || 278, minHeight: node.height || undefined }}
    >
      {hasIn && <span className="exp-handle exp-handle-in" title="Connect input" />}
      <span className={`exp-handle exp-handle-out ${wiring ? 'is-active' : ''}`} title="Drag to connect output" onPointerDown={(event) => onWire(event, node)} />
      <div className="exp-node-header" onPointerDown={(event) => onDrag(event, node)}>
        <div className="exp-node-header-top">
          <div className="exp-node-header-meta">
            <span className="exp-node-badge">{badgeFor(node)}</span>
            <span className={`exp-status-pill exp-status--${status.toLowerCase()}`}>{status}</span>
          </div>
          <div className="exp-node-tools">
            <button type="button" className="exp-node-tool-btn" title="Rename" onClick={rename}>✎</button>
            <button type="button" className="exp-node-tool-btn" title="Expand / collapse" onClick={() => { session.patch(node, { collapsed: !node.collapsed }); session.persist(); session.emit(); }}>{node.collapsed ? '▸' : '▾'}</button>
            <button type="button" className="exp-node-tool-btn" title="Duplicate" onClick={duplicate}>⧉</button>
            <button type="button" className="exp-node-tool-btn" title="Delete" onClick={remove}>×</button>
          </div>
        </div>
        {editing ? <TitleInput session={session} exp={exp} node={node} /> : <span className="exp-node-title" title="Double-click to rename" onDoubleClick={rename}>{node.title}</span>}
      </div>
      {!node.collapsed && <div className="exp-node-body"><NodeBody session={session} exp={exp} node={node} /></div>}
      {isJarvis && <span className="exp-resizer" title="Drag to resize" onPointerDown={(event) => onResize(event, node)} />}
    </div>
  );
}
