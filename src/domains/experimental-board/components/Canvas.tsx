import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { useTheme } from '@/core/theme/useTheme';
import { storageSet } from '@/shared/lib/storage';
import { BOARD_THEME_KEY, type BoardSession } from '../services/session';
import { timeNow } from '../services/templates';
import type { Experiment, ExpNode } from '../types';
import { Edges, bezier } from './Edges';
import { Minimap } from './Minimap';
import { NodeCard } from './NodeCard';
import { Overlays } from './Overlays';
import { ExpIcon } from './parts';
import { Popover } from './Popover';

/** Follows the pointer until it is released, wherever that happens. */
function track(move: (event: PointerEvent) => void, up: (event: PointerEvent) => void) {
  const end = (event: PointerEvent) => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', end);
    up(event);
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
}

export function Canvas({ session, exp }: { session: BoardSession; exp: Experiment }) {
  const globalTheme = useTheme();
  const theme = session.themePref === 'dark' || session.themePref === 'light' ? session.themePref : globalTheme;
  const viewport = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [marquee, setMarquee] = useState<CSSProperties | null>(null);
  const [panning, setPanning] = useState(false);
  const [wire, setWire] = useState<{ from: string; d: string } | null>(null);
  const { mode, popover, selected } = session;

  useLayoutEffect(() => {
    session.attach(root.current);
    const shell = root.current?.closest('.workspace-shell');
    shell?.classList.add('exp-canvas-active');
    return () => {
      shell?.classList.remove('exp-canvas-active');
      session.attach(null);
    };
  }, [session]);

  // Any redraw can change a card's height, so check after every one.
  useLayoutEffect(() => session.measure());

  // Wheel zoom needs a non-passive listener, which React does not offer.
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const zoomAtPointer = (event: WheelEvent) => {
      if ((event.target as Element).closest('.exp-popover, .exp-jarvis-log, .exp-output-content, textarea')) return;
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      const { x, y, zoom } = exp.viewport;
      const next = Math.min(2, Math.max(0.2, +(zoom * (event.deltaY < 0 ? 1.09 : 0.92)).toFixed(2)));
      exp.viewport = { x: Math.round(mx - ((mx - x) / zoom) * next), y: Math.round(my - ((my - y) / zoom) * next), zoom: next };
      session.emit();
    };
    element.addEventListener('wheel', zoomAtPointer, { passive: false });
    return () => element.removeEventListener('wheel', zoomAtPointer);
  }, [session, exp]);

  const background = (event: ReactPointerEvent) => {
    const element = viewport.current!;
    const target = event.target as Element;
    if (target !== element && !target.classList.contains('exp-stage') && !target.classList.contains('exp-edges-svg')) return;
    session.set({ popover: null, selectedEdge: null });
    const startX = event.clientX;
    const startY = event.clientY;
    if (mode === 'pan' || event.button === 1) {
      setPanning(true);
      const { x, y } = exp.viewport;
      track(
        (move) => {
          exp.viewport = { ...exp.viewport, x: Math.round(x + move.clientX - startX), y: Math.round(y + move.clientY - startY) };
          session.emit();
        },
        () => {
          setPanning(false);
          session.persist();
        },
      );
      return;
    }
    const rect = element.getBoundingClientRect();
    const sx = startX - rect.left;
    const sy = startY - rect.top;
    let dragged = false;
    setMarquee({});
    track(
      (move) => {
        const cx = move.clientX - rect.left;
        const cy = move.clientY - rect.top;
        if (Math.hypot(cx - sx, cy - sy) > 4) dragged = true;
        setMarquee({ left: Math.min(sx, cx), top: Math.min(sy, cy), width: Math.abs(cx - sx), height: Math.abs(cy - sy) });
      },
      (up) => {
        setMarquee(null);
        if (!dragged) {
          session.selected.clear();
          session.emit();
          return;
        }
        const cx = up.clientX - rect.left;
        const cy = up.clientY - rect.top;
        const { x, y, zoom } = exp.viewport;
        const x1 = (Math.min(sx, cx) - x) / zoom;
        const y1 = (Math.min(sy, cy) - y) / zoom;
        const x2 = (Math.max(sx, cx) - x) / zoom;
        const y2 = (Math.max(sy, cy) - y) / zoom;
        session.set({ selected: new Set(exp.nodes.filter((n) => n.type !== 'experimentGroupNode' && n.x + (n.width || 270) > x1 && n.x < x2 && n.y + 120 > y1 && n.y < y2).map((n) => n.id)) });
      },
    );
  };

  /** Drags a card, the other selected cards, or a group with everything inside it. */
  const dragNode = (event: ReactPointerEvent, node: ExpNode) => {
    if (event.button !== 0 || (event.target as Element).closest('button, input')) return;
    event.stopPropagation();
    session.select(node.id, event.shiftKey);

    const moving = [node];
    if (node.type === 'experimentGroupNode') moving.push(...session.enclosed(exp, node));
    else if (session.selected.size > 1) {
      moving.push(...exp.nodes.filter((n) => session.selected.has(n.id) && n.id !== node.id && n.type !== 'experimentGroupNode'));
    }
    const start = moving.map((n) => ({ n, x: n.x, y: n.y }));
    const sx = event.clientX;
    const sy = event.clientY;
    let moved = false;
    track(
      (move) => {
        const dx = (move.clientX - sx) / exp.viewport.zoom;
        const dy = (move.clientY - sy) / exp.viewport.zoom;
        if (!moved && Math.hypot(dx, dy) > 3) {
          moved = true;
          session.pushUndo(exp);
        }
        if (!moved) return;
        for (const item of start) {
          item.n.x = Math.round(item.x + dx);
          item.n.y = Math.round(item.y + dy);
        }
        session.emit();
      },
      () => {
        if (moved) session.commit(exp, { recordUndo: false });
      },
    );
  };

  const resizeNode = (event: ReactPointerEvent, node: ExpNode) => {
    event.stopPropagation();
    session.pushUndo(exp);
    const sx = event.clientX;
    const sy = event.clientY;
    const width = node.width || 340;
    const height = node.height || 240;
    track(
      (move) => {
        node.width = Math.max(260, Math.round(width + (move.clientX - sx) / exp.viewport.zoom));
        node.height = Math.max(190, Math.round(height + (move.clientY - sy) / exp.viewport.zoom));
        session.emit();
      },
      () => session.commit(exp, { recordUndo: false }),
    );
  };

  const drawWire = (event: ReactPointerEvent, source: ExpNode) => {
    event.stopPropagation();
    const size = session.dims(source);
    const x1 = source.x + size.w;
    const y1 = source.y + size.h / 2;
    const rect = viewport.current!.getBoundingClientRect();
    setWire({ from: source.id, d: '' });
    track(
      (move) => setWire({ from: source.id, d: bezier(x1, y1, (move.clientX - rect.left - exp.viewport.x) / exp.viewport.zoom, (move.clientY - rect.top - exp.viewport.y) / exp.viewport.zoom) }),
      (up) => {
        setWire(null);
        const targetId = document.elementFromPoint(up.clientX, up.clientY)?.closest<HTMLElement>('.exp-node')?.dataset.nodeId;
        if (targetId && targetId !== source.id) session.connect(exp, source, targetId);
      },
    );
  };

  const jarvisTarget = () => exp.nodes.find((n) => n.type === 'jarvisNode' && selected.has(n.id)) ?? exp.nodes.find((n) => n.type === 'jarvisNode');

  const openJarvis = () => {
    const target = jarvisTarget() ?? session.addJarvis(exp, 'growth', () => 'Ready to orchestrate your experiment.');
    if (target) session.set({ modal: { type: 'jarvis', nodeId: target.id } });
  };

  const runExperiment = () => {
    const target = jarvisTarget();
    if (target) return void session.run(exp, target);
    session.set({ popover: 'jarvis' });
    session.showToast('Add a Jarvis Agent node to run the experiment');
  };

  const rail = (id: string) => {
    if (id === 'mode') return session.set({ mode: mode === 'pan' ? 'select' : 'pan' });
    if (id === 'voice') return void session.addNode(exp, { type: 'voiceNode', title: 'Voice Note', transcript: '' });
    if (id === 'group') return session.createGroup(exp);
    session.set({ popover: popover === id ? null : id });
  };

  const tools: ([string, string, string] | null)[] = [
    ['mode', mode === 'pan' ? 'hand' : 'cursor', mode === 'pan' ? 'Pan Mode (click to switch to Select)' : 'Select Mode (click to switch to Pan)'],
    null,
    ['context', 'context', 'CoLift Context'],
    ['social', 'social', 'Social Media'],
    ['website', 'web', 'Website & URL'],
    ['file', 'file', 'Upload Files'],
    ['note', 'note', 'Text & Notes'],
    ['voice', 'mic', 'Voice Input'],
    null,
    ['jarvis', 'jarvis', 'Jarvis Agent'],
    ['plugin', 'plugin', 'Plugins'],
    ['group', 'group', 'Group Nodes'],
    ['output', 'output', 'Output Blocks & Previous Outputs'],
  ];

  const commitName = (input: HTMLInputElement) => {
    const next = input.value.trim() || exp.name;
    input.value = next;
    if (next === exp.name) return;
    session.patch(exp, { name: next });
    session.commit(exp);
  };

  const zoomBy = (step: number) => {
    session.patch(exp, { viewport: { ...exp.viewport, zoom: Math.min(2, Math.max(0.2, +(exp.viewport.zoom + step).toFixed(2))) } });
    session.persist();
    session.emit();
  };

  return (
    <div ref={root} className="exp-app" data-exp-theme={theme}>
      <div className="exp-workspace">
        <header className="exp-topbar">
          <div className="exp-topbar-left">
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.close()}><ExpIcon name="back" /><span>Overview</span></button>
            <input key={exp.name} className="exp-title-input" defaultValue={exp.name} aria-label="Experiment title" onBlur={(e) => commitName(e.currentTarget)} onKeyDown={(e) => { if (e.key === 'Enter') commitName(e.currentTarget); }} />
            <span className={`exp-autosave ${session.saving ? 'is-saving' : ''}`}><span className="exp-autosave-dot" />{session.saving ? 'Saving…' : `Autosaved · ${timeNow()}`}</span>
          </div>
          <div className="exp-topbar-right">
            <button type="button" className="exp-btn exp-btn-sm exp-btn-icon" title="Undo (Cmd/Ctrl+Z)" disabled={!session.canUndo} onClick={session.undo}><ExpIcon name="undo" /></button>
            <button type="button" className="exp-btn exp-btn-sm exp-btn-icon" title="Redo (Cmd/Ctrl+Shift+Z)" disabled={!session.canRedo} onClick={session.redo}><ExpIcon name="redo" /></button>
            <span className="exp-divider-v" />
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.set({ drawer: 'hypothesis', popover: null })}><ExpIcon name="history" /><span>Hypothesis & Versions</span></button>
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.set({ modal: 'share', popover: null })}><ExpIcon name="share" /><span>Share</span></button>
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => session.set({ modal: 'export', popover: null })}><ExpIcon name="export" /><span>Export</span></button>
            <button
              type="button"
              className="exp-btn exp-btn-sm exp-btn-icon"
              title={`Theme: ${session.themePref}`}
              onClick={() => {
                const next = theme === 'dark' ? 'light' : 'dark';
                storageSet(BOARD_THEME_KEY, next);
                session.patch(session, { themePref: next });
                session.showToast(`Switched canvas to ${next} mode`);
              }}
            >
              <ExpIcon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <span className="exp-divider-v" />
            <button type="button" className="exp-btn exp-btn-sm" onClick={openJarvis}><ExpIcon name="jarvis" /><span>Open Jarvis</span></button>
            <button type="button" className="exp-btn exp-btn-sm exp-btn-primary" onClick={runExperiment}><ExpIcon name="play" /><span>Run Experiment</span></button>
          </div>
        </header>

        <div ref={viewport} className={`exp-viewport ${mode === 'pan' ? 'is-pan-mode' : ''} ${panning ? 'is-panning' : ''}`} onPointerDown={background}>
          <aside className="exp-rail" aria-label="Canvas toolbar">
            {tools.map((tool, index) => tool ? (
              <button key={tool[0]} type="button" className={`exp-rail-btn ${popover === tool[0] || (tool[0] === 'mode' && mode === 'pan') ? 'is-active' : ''}`} title={tool[2]} aria-label={tool[2]} onClick={() => rail(tool[0])}>
                <ExpIcon name={tool[1]} />
              </button>
            ) : <span key={index} className="exp-rail-sep" />)}
          </aside>

          <Popover session={session} exp={exp} />

          {!exp.nodes.length && (
            <div className="exp-empty-card">
              <div className="exp-empty-mark" aria-hidden="true">✦</div>
              <h2>Where context meets experimentation.</h2>
              <p>Connect your knowledge, leverage Jarvis, and turn ideas into actionable growth experiments.</p>
              <div className="exp-empty-actions">
                <button type="button" className="exp-btn exp-btn-primary" onClick={() => session.set({ popover: 'context' })}>Create your first node</button>
                <button type="button" className="exp-btn" onClick={() => session.set({ modal: 'templates' })}>Explore templates</button>
              </div>
            </div>
          )}

          <div className="exp-stage" style={{ transform: `translate(${exp.viewport.x}px, ${exp.viewport.y}px) scale(${exp.viewport.zoom})` }}>
            <Edges session={session} exp={exp} wire={wire?.d} />
            {exp.nodes.map((node) => (
              <NodeCard key={node.id} session={session} exp={exp} node={node} wiring={wire?.from === node.id} onDrag={dragNode} onResize={resizeNode} onWire={drawWire} />
            ))}
          </div>

          {marquee && <div className="exp-marquee" style={marquee} />}

          <div className="exp-bottom-controls" aria-label="Canvas controls">
            <button type="button" className={`exp-btn exp-btn-sm exp-btn-icon ${mode === 'select' ? 'exp-btn-primary' : ''}`} title="Select mode" onClick={() => session.set({ mode: 'select' })}><ExpIcon name="cursor" /></button>
            <button type="button" className={`exp-btn exp-btn-sm exp-btn-icon ${mode === 'pan' ? 'exp-btn-primary' : ''}`} title="Pan mode" onClick={() => session.set({ mode: 'pan' })}><ExpIcon name="hand" /></button>
            <span className="exp-divider-v" />
            <button type="button" className="exp-btn exp-btn-sm exp-btn-icon" title="Zoom out" onClick={() => zoomBy(-0.15)}>−</button>
            <span className="exp-zoom-readout">{Math.round(exp.viewport.zoom * 100)}%</span>
            <button type="button" className="exp-btn exp-btn-sm exp-btn-icon" title="Zoom in" onClick={() => zoomBy(0.15)}>＋</button>
            <button type="button" className="exp-btn exp-btn-sm exp-btn-icon" title="Fit to screen" onClick={session.fit}><ExpIcon name="fit" /></button>
            <button type="button" className={`exp-btn exp-btn-sm exp-btn-icon ${session.minimap ? 'exp-btn-primary' : ''}`} title="Toggle minimap" onClick={() => session.set({ minimap: !session.minimap })}><ExpIcon name="map" /></button>
          </div>

          <Minimap session={session} exp={exp} />
        </div>

        <Overlays session={session} exp={exp} />
        {session.toast && <div className="exp-toast" role="status">{session.toast}</div>}
      </div>
    </div>
  );
}
