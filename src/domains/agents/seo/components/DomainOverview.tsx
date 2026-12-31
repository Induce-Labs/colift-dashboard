import { activeProject, save } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { bareDomain, field, Kpi, LineChart, Table } from './parts';

const TOP_PAGES = [
  { path: '/', traffic: '6,420', share: '34%', keywords: 412 },
  { path: '/features/memory', traffic: '3,180', share: '17%', keywords: 238 },
  { path: '/guides/signal-outbound', traffic: '2,490', share: '13%', keywords: 194 },
  { path: '/templates/landing-audit', traffic: '1,910', share: '10%', keywords: 156 },
];
const COMPETITORS = [
  { domain: 'semrush.com', overlap: '68%', dr: 91, traffic: '1.4M' },
  { domain: 'clay.com', overlap: '54%', dr: 78, traffic: '198k' },
  { domain: 'mutinyhq.com', overlap: '47%', dr: 71, traffic: '42.3k' },
  { domain: 'apollo.io', overlap: '39%', dr: 84, traffic: '612k' },
];

export function DomainOverview({ model, draw }: { model: SeoModel; draw: Draw }) {
  const domain = model.state.analyzedDomain || activeProject(model.state).domain;
  const hash = [...domain].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const analyze = (next: string) => draw((m) => { m.state.analyzedDomain = next; save(m, `Analyzed ${next}.`); });
  return (
    <>
      <form className="mem-form-card" onSubmit={(event) => {
        event.preventDefault();
        const next = bareDomain(field(event.currentTarget, 'domain'));
        if (next) analyze(next);
      }}>
        <div className="mem-form-header"><h3>Analyze any domain or competitor</h3></div>
        <div className="seo-step-inline">
          <input name="domain" placeholder="Enter domain (e.g. colift.ai or competitor.com)" defaultValue={domain} required maxLength={90} />
          <button type="submit" className="mem-btn mem-btn-primary">Analyze domain</button>
        </div>
      </form>
      <section className="seo-kpi-grid">
        <Kpi label="Authority Score" value={48 + (hash % 36)} note={domain} />
        <Kpi label="Est. Organic Traffic" value={(12400 + (hash % 48) * 950).toLocaleString()} note="+14.8% MoM" tone="up" />
        <Kpi label="Organic Keywords" value={(1820 + (hash % 30) * 140).toLocaleString()} note="Top 100 rankings" />
        <Kpi label="Referring Domains" value={210 + (hash % 240)} note="76% DoFollow" />
      </section>
      <section className="seo-chart-card">
        <div className="seo-chart-head">
          <h3>Organic Search Traffic Trend · {domain}</h3>
          <span className="mem-badge">Last 6 months</span>
        </div>
        <LineChart a={[38, 44, 51, 59, 68, 79, 86, 94]} maxA={100} />
        <div className="seo-chart-axis"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
      </section>
      <div className="seo-two-col">
        <section className="seo-card">
          <div className="flow-toolbar"><h2>Top Organic Pages</h2></div>
          <Table head={['Page', 'Traffic', 'Share', 'KWs']}>
            {TOP_PAGES.map((p) => (
              <tr key={p.path}><td className="seo-mono">{p.path}</td><td className="seo-num">{p.traffic}</td><td className="seo-num">{p.share}</td><td className="seo-num">{p.keywords}</td></tr>
            ))}
          </Table>
        </section>
        <section className="seo-card">
          <div className="flow-toolbar"><h2>Top Organic Competitors</h2></div>
          <Table head={['Competitor', 'Overlap', 'DR', 'Traffic']}>
            {COMPETITORS.map((c) => (
              <tr key={c.domain}>
                <td><button type="button" className="mem-btn mem-btn-sm mem-btn-ghost" style={{ padding: 0, fontWeight: 600, color: 'var(--ink)' }} onClick={() => analyze(c.domain)}>{c.domain} ↗</button></td>
                <td className="seo-num">{c.overlap}</td><td className="seo-num">{c.dr}</td><td className="seo-num">{c.traffic}</td>
              </tr>
            ))}
          </Table>
        </section>
      </div>
    </>
  );
}
