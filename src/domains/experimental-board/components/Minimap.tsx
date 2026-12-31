import type { MouseEvent } from 'react';
import type { BoardSession } from '../services/session';
import type { Experiment } from '../types';

export function Minimap({ session, exp }: { session: BoardSession; exp: Experiment }) {
  const { sizes, view } = session;
  if (!exp.nodes.length || !view) {
    return <div className="exp-minimap" hidden={!session.minimap} aria-label="Canvas minimap"><svg viewBox="0 0 186 116" /></div>;
  }
  const size = (id: string) => sizes[id] ?? { w: 280, h: 170 };
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const n of exp.nodes) {
    minX = Math.min(minX, n.x - 100);
    minY = Math.min(minY, n.y - 100);
    maxX = Math.max(maxX, n.x + size(n.id).w + 100);
    maxY = Math.max(maxY, n.y + size(n.id).h + 100);
  }
  const spanW = Math.max(600, maxX - minX);
  const spanH = Math.max(380, maxY - minY);
  const scale = Math.min(186 / spanW, 116 / spanH);
  const ox = (186 - spanW * scale) / 2 - minX * scale;
  const oy = (116 - spanH * scale) / 2 - minY * scale;
  const { x, y, zoom } = exp.viewport;
  const f = (value: number) => value.toFixed(1);

  const jump = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const worldX = (event.clientX - rect.left - ox) / scale;
    const worldY = (event.clientY - rect.top - oy) / scale;
    session.patch(exp, { viewport: { zoom, x: Math.round(view.width / 2 - worldX * zoom), y: Math.round(view.height / 2 - worldY * zoom) } });
    session.emit();
  };

  return (
    <div className="exp-minimap" hidden={!session.minimap} aria-label="Canvas minimap" onClick={jump}>
      <svg viewBox="0 0 186 116">
        {exp.nodes.map((n) => {
          const group = n.type === 'experimentGroupNode';
          return (
            <rect
              key={n.id}
              x={f(n.x * scale + ox)}
              y={f(n.y * scale + oy)}
              width={f(Math.max(5, size(n.id).w * scale))}
              height={f(Math.max(4, size(n.id).h * scale))}
              rx="2"
              fill={group ? 'none' : n.type === 'jarvisNode' ? '#111111' : n.type === 'outputNode' ? '#5e91ba' : '#a1a1aa'}
              stroke={group ? '#94a3b8' : 'none'}
              strokeDasharray={group ? '2 2' : undefined}
              opacity="0.82"
            />
          );
        })}
        <rect x={f((-x / zoom) * scale + ox)} y={f((-y / zoom) * scale + oy)} width={f(Math.max(12, (view.width / zoom) * scale))} height={f(Math.max(8, (view.height / zoom) * scale))} fill="rgba(94,145,186,0.12)" stroke="#5e91ba" strokeWidth="1.2" rx="2" />
      </svg>
    </div>
  );
}
