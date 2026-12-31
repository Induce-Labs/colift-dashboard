'use client';

import { useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { inkAware } from '@/shared/lib/color';
import { uid, writeJson } from '@/shared/lib/storage';
import { getBrain, KEYS } from '../services/store';
import type { BrainGraph, BrainNode } from '../types';
import { formValues } from './parts';

const COLORS = ['#f2bc79', '#a99af4', '#83ceac', '#85b6f9', '#eca5c4', '#111111'];
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function Brain() {
  const [graph, setGraph] = useState(getBrain);
  const [selected, setSelected] = useState(() => graph.nodes[0]?.id || 'root');
  const [linking, setLinking] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [help, setHelp] = useState('Drag nodes to arrange your visual memory board, or select any node to inspect and edit it.');
  const [revision, setRevision] = useState(0);
  const linkSource = useRef<string | null>(null);
  const drag = useRef<{ pointer: number; startX: number; startY: number; origX: number; origY: number; node: BrainNode; moved: boolean } | null>(null);

  const persist = (next: BrainGraph, message: string) => {
    setGraph(next);
    writeJson(KEYS.brain, next);
    setHelp(message);
  };
  const select = (id: string) => {
    setSelected(id);
    setRevision((r) => r + 1);
  };

  const down = (event: PointerEvent<HTMLDivElement>, node: BrainNode) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, origX: node.x, origY: node.y, node, moved: false };
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== event.pointerId) return;
    const dx = (event.clientX - d.startX) / zoom;
    const dy = (event.clientY - d.startY) / zoom;
    if (Math.hypot(dx, dy) > 3) d.moved = true;
    const node = { ...d.node, x: clamp(Math.round(d.origX + dx), 60, 670), y: clamp(Math.round(d.origY + dy), 40, 480) };
    d.node = node;
    setGraph((current) => ({ ...current, nodes: current.nodes.map((n) => (n.id === node.id ? node : n)) }));
  };

  const up = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const node = d.node;
    if (d.moved) {
      persist({ ...graph, nodes: graph.nodes.map((n) => (n.id === node.id ? node : n)) }, `Moved “${node.title}”.`);
      return;
    }
    if (linking) {
      const source = linkSource.current;
      if (!source) {
        linkSource.current = node.id;
        setHelp(`Linking from “${node.title}” — select another node.`);
      } else if (source !== node.id) {
        const exists = graph.edges.some((edge) => edge.includes(source) && edge.includes(node.id));
        setLinking(false);
        linkSource.current = null;
        persist(exists ? graph : { ...graph, edges: [...graph.edges, [source, node.id]] }, exists ? 'These nodes are already linked.' : 'Nodes connected on Brain.');
      }
    }
    select(node.id);
  };

  const addNode = () => {
    const parent = graph.nodes.find((n) => n.id === selected) ?? graph.nodes[0];
    if (!parent) return;
    const angle = (graph.nodes.length * 1.15) % (Math.PI * 2);
    const created = {
      id: 'n-' + uid().slice(0, 6),
      title: 'New insight ' + (graph.nodes.length + 1),
      kind: 'Concept',
      color: COLORS[graph.nodes.length % (COLORS.length - 1)]!,
      x: clamp(Math.round(parent.x + Math.cos(angle) * 125), 80, 660),
      y: clamp(Math.round(parent.y + Math.sin(angle) * 105), 55, 465),
      notes: 'Connected to ' + parent.title + '. Edit details in the inspector.',
    };
    select(created.id);
    persist({ nodes: [...graph.nodes, created], edges: [...graph.edges, [parent.id, created.id]] }, `Added node linked to “${parent.title}”.`);
  };

  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const current = byId.get(selected);

  return (
    <section className="brain-surface">
      <header className="brain-toolbar">
        <div className="brain-toolbar-left">
          <strong>Memory Mind Map</strong>
          <span className="brain-stats">{graph.nodes.length} nodes · {graph.edges.length} connections</span>
        </div>
        <div className="mem-actions">
          <button type="button" className="mem-btn mem-btn-sm" aria-label="Zoom out" onClick={() => setZoom(clamp(+(zoom - 0.1).toFixed(2), 0.7, 1.4))}>−</button>
          <button type="button" className="mem-btn mem-btn-sm tabular-nums" onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>
          <button type="button" className="mem-btn mem-btn-sm" aria-label="Zoom in" onClick={() => setZoom(clamp(+(zoom + 0.1).toFixed(2), 0.7, 1.4))}>＋</button>
          <button type="button" className="mem-btn mem-btn-sm" aria-pressed={linking} onClick={() => { linkSource.current = null; setLinking(!linking); setHelp(linking ? 'Link mode cancelled.' : 'Select two nodes on the board to connect them.'); }}>↝ Link nodes</button>
          <button type="button" className="mem-btn mem-btn-sm mem-btn-primary" onClick={addNode}>＋ Add node</button>
        </div>
      </header>
      <div className="canvas-help" role="status">{help}</div>
      <div className="brain-workspace">
        <div className="brain-viewport">
          <div className="brain-stage" style={{ transform: `scale(${zoom})` }}>
            <svg className="brain-edges" viewBox="0 0 740 520" aria-hidden="true">
              {graph.edges.map(([from, to]) => {
                const a = byId.get(from);
                const b = byId.get(to);
                if (!a || !b) return null;
                const mx = (a.x + b.x) / 2;
                return <path key={`${from}-${to}`} className={`brain-edge-path ${from === selected || to === selected ? 'is-highlighted' : ''}`} d={`M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`} />;
              })}
            </svg>
            {graph.nodes.map((node) => (
              <div
                key={node.id}
                className={`brain-node ${node.root ? 'is-root' : ''} ${node.id === selected ? 'is-selected' : ''}`}
                style={{ left: node.x, top: node.y }}
                tabIndex={0}
                onPointerDown={(event) => down(event, node)}
                onPointerMove={move}
                onPointerUp={up}
              >
                <div className="brain-node-head">
                  <span className="brain-node-dot" style={{ background: node.root ? '#85b6f9' : inkAware(node.color) }} />
                  <span className="brain-node-kind">{node.kind || 'Concept'}</span>
                </div>
                <strong className="brain-node-title">{node.title}</strong>
              </div>
            ))}
          </div>
        </div>
        <aside className="brain-inspector" aria-label="Selected node details">
          {current && (
            <Inspector
              key={`${current.id}-${revision}`}
              node={current}
              connected={graph.edges.filter((e) => e.includes(current.id)).flatMap((e) => byId.get(e[0] === current.id ? e[1] : e[0]) ?? [])}
              onSave={(node) => {
                setRevision((r) => r + 1);
                persist({ ...graph, nodes: graph.nodes.map((n) => (n.id === node.id ? node : n)) }, `Updated node “${node.title}”.`);
              }}
              onDelete={() => {
                const nodes = graph.nodes.filter((n) => n.id !== current.id);
                select(nodes[0]?.id || 'root');
                persist({ nodes, edges: graph.edges.filter((e) => !e.includes(current.id)) }, `Deleted node “${current.title}”.`);
              }}
            />
          )}
        </aside>
      </div>
    </section>
  );
}

function Inspector({ node, connected, onSave, onDelete }: { node: BrainNode; connected: BrainNode[]; onSave: (node: BrainNode) => void; onDelete: () => void }) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    onSave({ ...node, title: get('title') || node.title, kind: get('kind') || 'Concept', notes: get('notes'), color: get('color') || node.color });
  };
  return (
    <>
      <div>
        <h3>Node inspector</h3>
        <p className="brain-inspector-sub">Edit this node or add child branches directly on the board.</p>
      </div>
      <form className="mem-field" style={{ gap: 10 }} onSubmit={submit}>
        <label className="mem-field">Title<input name="title" maxLength={60} required defaultValue={node.title} /></label>
        <label className="mem-field">Cluster label<input name="kind" maxLength={24} defaultValue={node.kind || 'Concept'} /></label>
        <label className="mem-field">Notes<textarea name="notes" rows={4} maxLength={400} defaultValue={node.notes || ''} /></label>
        <div className="mem-field">Accent color
          <div className="color-swatches">
            {COLORS.map((hex) => (
              <label key={hex} className="color-swatch-option">
                <input type="radio" name="color" value={hex} defaultChecked={node.color === hex} />
                <span className="color-swatch-dot" style={{ background: inkAware(hex), width: 20, height: 20 }} />
              </label>
            ))}
          </div>
        </div>
        <div className="mem-actions" style={{ justifyContent: 'space-between', marginTop: 4 }}>
          <button type="submit" className="mem-btn mem-btn-sm mem-btn-primary">Update node</button>
          {!node.root && <button type="button" className="mem-btn mem-btn-sm mem-btn-danger" onClick={onDelete}>Delete</button>}
        </div>
      </form>
      <div>
        <span className="mcp-copy-label">Connected to ({connected.length})</span>
        <div className="brain-links-list">
          {connected.length ? connected.map((c) => <span key={c.id} className="brain-link-chip">{c.title}</span>) : <span className="brain-inspector-sub">No connections yet.</span>}
        </div>
      </div>
    </>
  );
}
