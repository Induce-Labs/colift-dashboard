import { activeProject, markStepDone, save } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { Kpi, LineChart, SeoIcon, Table } from './parts';

type Props = { model: SeoModel; draw: Draw };

const RANGES = {
  '28d': { clicks: '14,820', cDelta: '+18.4% vs prev 28d', impr: '312.4k', iDelta: '+22.1% vs prev 28d', ctr: '4.74%', ctrDelta: '+0.32%', pos: '8.4', posDelta: '▲ 1.6 improved', seriesClicks: [360, 410, 440, 490, 470, 535, 580, 610, 595, 660, 710, 760], seriesImpr: [72, 78, 82, 89, 86, 94, 102, 108, 112, 118, 126, 134], axis: ['Dec 1', 'Dec 6', 'Dec 11', 'Dec 16', 'Dec 21', 'Dec 28'] },
  '90d': { clicks: '41,290', cDelta: '+31.2% vs prev 90d', impr: '894.1k', iDelta: '+37.8% vs prev 90d', ctr: '4.62%', ctrDelta: '+0.48%', pos: '9.1', posDelta: '▲ 2.4 improved', seriesClicks: [240, 275, 310, 340, 390, 420, 465, 510, 545, 610, 680, 760], seriesImpr: [54, 58, 66, 72, 79, 85, 92, 101, 110, 118, 127, 134], axis: ['Oct 1', 'Oct 18', 'Nov 4', 'Nov 21', 'Dec 9', 'Dec 28'] },
  '12m': { clicks: '148.6k', cDelta: '+84.0% YoY', impr: '3.24M', iDelta: '+96.5% YoY', ctr: '4.58%', ctrDelta: '+0.71%', pos: '10.2', posDelta: '▲ 4.1 improved', seriesClicks: [110, 145, 190, 230, 280, 340, 390, 455, 520, 610, 690, 760], seriesImpr: [28, 36, 44, 52, 63, 74, 83, 94, 105, 116, 126, 134], axis: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'] },
};

const QUERIES = [
  { q: 'gtm automation platform', clicks: 2840, impr: 46200, ctr: '6.1%', pos: 3.4 },
  { q: 'coLift dashboard', clicks: 2190, impr: 18400, ctr: '11.9%', pos: 1.2 },
  { q: 'landing page experiment canvas', clicks: 1620, impr: 38900, ctr: '4.2%', pos: 6.8 },
  { q: 'icp buyer intent signals', clicks: 1410, impr: 29300, ctr: '4.8%', pos: 5.1 },
  { q: 'ai growth workspace for saas', clicks: 1180, impr: 27800, ctr: '4.2%', pos: 7.4 },
];

export function SearchConsole({ model, draw }: Props) {
  const { state } = model;
  const r = RANGES[state.gscRange as keyof typeof RANGES] ?? RANGES['28d'];
  return (
    <>
      <section className="seo-chatbot-banner">
        <div className="seo-chatbot-left">
          <span className="seo-chatbot-badge"><SeoIcon name="search-console" /></span>
          <div>
            <strong>Google Search Console · {activeProject(state).domain}</strong>
            <p>{state.gscConnected ? 'Property synced with live query and impression data.' : 'Connect your Google Search Console property to import organic performance.'}</p>
          </div>
        </div>
        <div className="mem-actions">
          <div className="seo-subtabs">
            {Object.keys(RANGES).map((k) => (
              <button key={k} type="button" className="seo-subtab" aria-selected={state.gscRange === k} onClick={() => draw((m) => { m.state.gscRange = k; save(m); })}>{k}</button>
            ))}
          </div>
          <button type="button" className={`mem-btn mem-btn-sm ${state.gscConnected ? '' : 'mem-btn-primary'}`} onClick={() => draw((m) => { m.state.gscConnected = !m.state.gscConnected; save(m, m.state.gscConnected ? 'Connected Google Search Console.' : 'Disconnected Google Search Console.'); })}>
            {state.gscConnected ? 'Disconnect' : 'Connect GSC'}
          </button>
        </div>
      </section>
      <section className="seo-kpi-grid">
        <Kpi label="Total clicks" value={r.clicks} note={r.cDelta} tone="up" />
        <Kpi label="Total impressions" value={r.impr} note={r.iDelta} tone="up" />
        <Kpi label="Average CTR" value={r.ctr} note={r.ctrDelta} tone="up" />
        <Kpi label="Average position" value={r.pos} note={r.posDelta} tone="up" />
      </section>
      <section className="seo-chart-card">
        <div className="seo-chart-head">
          <h3>Organic Clicks & Impressions</h3>
          <div className="seo-chart-legend">
            <span><i className="status-dot status-dot--dark" />Clicks</span>
            <span><i className="status-dot" style={{ background: '#a99af4' }} />Impressions trend</span>
          </div>
        </div>
        <LineChart a={r.seriesClicks} b={r.seriesImpr} maxA={800} maxB={145} />
        <div className="seo-chart-axis">{r.axis.map((label) => <span key={label}>{label}</span>)}</div>
      </section>
      <section className="seo-card">
        <div className="flow-toolbar"><h2>Top Search Queries</h2><small>Sorted by clicks · {state.gscRange}</small></div>
        <Table head={['Query', 'Clicks', 'Impressions', 'CTR', 'Avg. Position']}>
          {QUERIES.map((item) => (
            <tr key={item.q}>
              <td><strong>{item.q}</strong></td>
              <td className="seo-num">{item.clicks.toLocaleString()}</td>
              <td className="seo-num">{item.impr.toLocaleString()}</td>
              <td className="seo-num">{item.ctr}</td>
              <td className="seo-num"><span className={`seo-pill ${item.pos <= 5 ? 'seo-pill--easy' : 'seo-pill--med'}`}>{item.pos}</span></td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}

const SEVERITY: Record<string, string> = { Error: 'seo-pill--hard', Warning: 'seo-pill--med', Notice: 'seo-pill--info' };

export function SiteAudit({ model, draw }: Props) {
  const { state, notice } = model;
  const open = (severity: string) => state.auditIssues.filter((i) => i.severity === severity && !i.resolved).length;
  const errors = open('Error');
  const warnings = open('Warning');
  const notices = open('Notice');
  const score = Math.max(45, Math.min(100, 100 - errors * 8 - warnings * 4 - notices * 2));
  const circumference = 2 * Math.PI * 44;
  return (
    <>
      <section className="seo-audit-top">
        <div className="seo-gauge-card">
          <div className="seo-gauge-wrap">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" fill="none" stroke="#f2f2f3" strokeWidth="8" />
              <circle cx="50" cy="50" r="44" fill="none" stroke={score >= 85 ? '#16a34a' : '#f59e0b'} strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference.toFixed(1)} strokeDashoffset={(circumference * (1 - score / 100)).toFixed(1)} />
            </svg>
            <div className="seo-gauge-center">
              <strong>{score}</strong>
              <span>Health score</span>
            </div>
          </div>
          <span className="seo-kpi-delta" style={{ marginTop: 10 }}>Last crawl · {state.lastCrawl}</span>
        </div>
        <div className="seo-kpi-grid" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
          <Kpi label="Pages crawled" value="48" note={activeProject(state).domain} />
          <Kpi label="Errors" value={errors} note={errors ? 'Needs immediate fix' : 'Zero critical errors'} tone={errors ? 'down' : 'up'} />
          <Kpi label="Warnings" value={warnings} note="On-page & Core Web Vitals" />
          <Kpi label="Notices" value={notices} note="Accessibility & metadata" />
        </div>
      </section>
      <section className="seo-card">
        <div className="flow-toolbar">
          <div><h2>Crawl Findings & Technical Checks</h2><small>{notice || 'Toggle any issue as resolved to recalculate site health.'}</small></div>
          <button type="button" className="mem-btn mem-btn-sm mem-btn-primary" onClick={() => draw((m) => { m.state.lastCrawl = 'Just now'; markStepDone(m, 'audit', 'Site audit crawl refreshed.'); })}>Run new crawl</button>
        </div>
        <div>
          {state.auditIssues.map((issue) => (
            <div key={issue.id} className={`seo-issue-row ${issue.resolved ? 'is-resolved' : ''}`}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="ctx-title-row">
                  <span className={`seo-pill ${SEVERITY[issue.severity] ?? 'seo-pill--easy'}`}>{issue.severity}</span>
                  <strong>{issue.title}</strong>
                  <span className="mem-badge tabular-nums">{issue.pages} pages</span>
                  <span className="mem-badge">{issue.category}</span>
                </div>
                <p className="ctx-snippet">{issue.fix}</p>
              </div>
              {issue.severity === 'Passed' ? (
                <span className="mem-badge mem-badge--active">Passed</span>
              ) : (
                <label className="ck-switch" style={{ flex: 'none' }}>
                  <input
                    type="checkbox"
                    checked={issue.resolved}
                    onChange={(event) => draw((m) => {
                      const target = m.state.auditIssues.find((i) => i.id === issue.id);
                      if (!target) return;
                      target.resolved = event.target.checked;
                      save(m, target.resolved ? `Marked “${target.title}” resolved.` : `Reopened “${target.title}”.`);
                    })}
                  />
                  <span>{issue.resolved ? 'Resolved' : 'Mark resolved'}</span>
                </label>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
