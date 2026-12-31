import type { BoardSession } from '../services/session';
import type { Experiment } from '../types';

export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.max(60, Math.abs(x2 - x1) * 0.45);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export function Edges({ session, exp, wire }: { session: BoardSession; exp: Experiment; wire?: string }) {
  const { sizes } = session;
  const byId = new Map(exp.nodes.map((n) => [n.id, n]));
  const lines = exp.edges.flatMap((edge) => {
    const a = byId.get(edge.source);
    const b = byId.get(edge.target);
    const da = a && sizes[a.id];
    const db = b && sizes[b.id];
    if (!a || !b || !da || !db) return [];
    const x1 = a.x + da.w;
    const y1 = a.y + da.h / 2;
    const y2 = b.y + db.h / 2;
    return [{ edge, d: bezier(x1, y1, b.x, y2), midX: (x1 + b.x) / 2, midY: (y1 + y2) / 2 }];
  });
  const chosen = lines.find((line) => line.edge.id === session.selectedEdge);

  return (
    <>
      <svg className="exp-edges-svg" aria-hidden="true">
        {lines.map(({ edge, d }) => {
          const selected = session.selectedEdge === edge.id;
          const flowing = session.flowing.has(edge.id);
          return (
            <g
              key={edge.id}
              className={`exp-edge-group ${selected ? 'is-selected' : ''} ${flowing ? 'is-flowing' : ''}`}
              onClick={(event) => {
                event.stopPropagation();
                session.selected.clear();
                session.set({ selectedEdge: selected ? null : edge.id });
              }}
            >
              <path className="exp-edge-hit" d={d} />
              <path className="exp-edge-path" d={d} />
              {flowing && (
                <>
                  <circle r="3.6" fill="#5e91ba"><animateMotion dur="0.95s" repeatCount="indefinite" path={d} /></circle>
                  <circle r="3.2" fill="#85b6f9"><animateMotion dur="0.95s" begin="0.47s" repeatCount="indefinite" path={d} /></circle>
                </>
              )}
            </g>
          );
        })}
        {wire && <path className="exp-edge-temp" d={wire} />}
      </svg>
      {chosen && (
        <button type="button" className="exp-edge-delete-pill" style={{ left: chosen.midX, top: chosen.midY }} onClick={(event) => { event.stopPropagation(); session.disconnect(exp, chosen.edge); }}>
          × Disconnect
        </button>
      )}
    </>
  );
}
