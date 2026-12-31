import { SEO_ICONS } from '../constants/data';

export function SeoIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SEO_ICONS[name] ?? SEO_ICONS.dashboard! }} />;
}

export function Kpi({ label, value, note, tone }: { label: string; value: string | number; note: string; tone?: 'up' | 'down' }) {
  return (
    <div className="seo-kpi-card">
      <span className="seo-kpi-label">{label}</span>
      <strong className="seo-kpi-value">{value}</strong>
      <span className={tone ? `seo-kpi-delta seo-delta-${tone}` : 'seo-kpi-delta'}>{note}</span>
    </div>
  );
}

export function Delta({ value }: { value: number }) {
  return <span className={value >= 0 ? 'seo-delta-up' : 'seo-delta-down'}>{value >= 0 ? '▲ +' + value : '▼ ' + value}</span>;
}

export function LinkType({ type }: { type: string }) {
  return <span className={`seo-pill ${type === 'DoFollow' ? 'seo-pill--info' : 'seo-pill--neutral'}`}>{type}</span>;
}

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="seo-table-wrap">
      <table className="seo-table">
        <thead><tr>{head.map((cell, i) => <th key={i}>{cell}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function LineChart({ a, b, maxA, maxB }: { a: number[]; b?: number[]; maxA: number; maxB?: number }) {
  const w = 960;
  const h = 190;
  const top = 14;
  const bottom = 10;
  const plot = h - top - bottom;
  const path = (values: number[], max: number) =>
    values.map((v, i) => `${i === 0 ? 'M' : 'L'}${((i / (values.length - 1)) * w).toFixed(1)},${(top + plot - (v / max) * plot).toFixed(1)}`).join(' ');
  return (
    <svg className="seo-chart-svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="seoAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5e91ba" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5e91ba" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1={top} x2={w} y2={top} stroke="#f2f2f3" strokeWidth="1" />
      <line x1="0" y1={top + plot * 0.5} x2={w} y2={top + plot * 0.5} stroke="#f2f2f3" strokeWidth="1" />
      <line x1="0" y1={h - bottom} x2={w} y2={h - bottom} stroke="#eaeaea" strokeWidth="1" />
      <path d={`${path(a, maxA)} L${w},${h} L0,${h} Z`} fill="url(#seoAreaGrad)" />
      {b && <path d={path(b, maxB!)} fill="none" stroke="#a99af4" strokeWidth="2" strokeDasharray="4 4" />}
      <path d={path(a, maxA)} fill="none" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const field = (form: HTMLFormElement, name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
export const bareDomain = (value: string) => value.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
export const selectStyle = { height: 36, border: '1px solid var(--line-control)', borderRadius: 8, padding: '0 10px', background: 'var(--bg)', fontSize: 12 };
