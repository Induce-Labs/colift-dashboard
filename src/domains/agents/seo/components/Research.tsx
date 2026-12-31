import type { FormEvent } from 'react';
import { uid } from '@/shared/lib/storage';
import { keywordsFromSeed, markStepDone, save, trackKeyword } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { Delta, field, Kpi, LinkType, selectStyle, Table } from './parts';

type Props = { model: SeoModel; draw: Draw };

const handle = (run: (form: HTMLFormElement) => void) => (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  run(event.currentTarget);
};

export function RankTracking({ model, draw }: Props) {
  const tracked = model.state.trackedKeywords;
  const top3 = tracked.filter((k) => k.position <= 3).length;
  const top10 = tracked.filter((k) => k.position <= 10).length;
  const average = tracked.length ? (tracked.reduce((sum, k) => sum + k.position, 0) / tracked.length).toFixed(1) : '—';
  return (
    <>
      <section className="seo-kpi-grid">
        <Kpi label="Tracked keywords" value={tracked.length} note="Daily rank checks" />
        <Kpi label="Top 3 positions" value={top3} note="High visibility" tone="up" />
        <Kpi label="Top 10 positions" value={top10} note={`${Math.round((top10 / Math.max(1, tracked.length)) * 100)}% page one`} />
        <Kpi label="Avg. position" value={average} note="▲ +2.6 vs last week" tone="up" />
      </section>
      <form className="mem-form-card" onSubmit={handle((form) => {
        const keyword = field(form, 'keyword');
        if (!keyword) return;
        draw((m) => {
          const count = m.state.trackedKeywords.length;
          trackKeyword(m, { keyword, position: 8 + (count % 12), delta: 2, best: 7, volume: 1400 + count * 320, url: field(form, 'url') || '/', device: field(form, 'device') });
        });
      })}>
        <div className="mem-form-header"><h3>Add keyword to Rank Tracking</h3></div>
        <div className="seo-step-inline">
          <input name="keyword" placeholder="Keyword to monitor (e.g. ai outbound platform)" required maxLength={90} />
          <input name="url" placeholder="Target path (e.g. /features)" defaultValue="/" maxLength={90} style={{ maxWidth: 200 }} />
          <select name="device" style={selectStyle}><option>Desktop</option><option>Mobile</option></select>
          <button type="submit" className="mem-btn mem-btn-primary">＋ Track keyword</button>
        </div>
      </form>
      <section className="seo-card">
        <div className="flow-toolbar"><h2>Tracked Keyword Positions</h2><small>{model.notice || 'Updated daily across Desktop & Mobile SERPs'}</small></div>
        <Table head={['Keyword', 'Rank', 'Best', 'Volume', 'Target URL', 'Device', 'SERP', '']}>
          {tracked.map((k) => (
            <tr key={k.id}>
              <td><strong>{k.keyword}</strong></td>
              <td className="seo-num">#{k.position} <Delta value={k.delta} /></td>
              <td className="seo-num">#{k.best}</td>
              <td className="seo-num">{k.volume.toLocaleString()}</td>
              <td className="seo-mono">{k.url}</td>
              <td><span className="seo-pill seo-pill--neutral">{k.device}</span></td>
              <td><span className="seo-pill seo-pill--info">{k.serp}</span></td>
              <td><button type="button" className="mem-btn mem-btn-sm mem-btn-ghost mem-btn-danger" aria-label={`Remove ${k.keyword}`} onClick={() => draw((m) => { m.state.trackedKeywords = m.state.trackedKeywords.filter((t) => t.id !== k.id); save(m, 'Removed keyword from Rank Tracking.'); })}>×</button></td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}

const INTENT: Record<string, string> = { Informational: 'seo-pill--info', Commercial: 'seo-pill--purple', Transactional: 'seo-pill--easy', Navigational: 'seo-pill--neutral' };

function Sparkline({ points }: { points: number[] }) {
  const max = Math.max(...points, 1);
  const coords = points.map((v, i) => `${Math.round((i / (points.length - 1)) * 54)},${Math.round(18 - (v / max) * 14)}`).join(' ');
  return <svg width="56" height="20" viewBox="0 0 56 20" fill="none" aria-hidden="true"><polyline points={coords} stroke="#5e91ba" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Keywords({ model, draw }: Props) {
  const { state, notice } = model;
  const tracked = new Set(state.trackedKeywords.map((k) => k.keyword.toLowerCase()));
  return (
    <>
      <form className="mem-form-card" onSubmit={handle((form) => {
        const seed = field(form, 'seed');
        if (!seed) return;
        draw((m) => {
          m.state.seedKeyword = seed;
          m.state.keywordIdeas = keywordsFromSeed(seed);
          markStepDone(m, 'keywords', `Generated ${m.state.keywordIdeas.length} ideas for “${seed}”.`);
        });
      })}>
        <div className="mem-form-header">
          <h3>Keyword Ideas Generator</h3>
          <span className="mem-badge tabular-nums">{state.keywordIdeas.length} ideas</span>
        </div>
        <div className="seo-step-inline">
          <input name="seed" placeholder="Enter seed keyword (e.g. running shoes, b2b outbound)" defaultValue={state.seedKeyword} required />
          <button type="submit" className="mem-btn mem-btn-primary">Get keyword ideas</button>
        </div>
      </form>
      <section className="seo-card">
        <div className="flow-toolbar">
          <div><h2>Keyword Opportunities</h2><small>{notice || (state.seedKeyword ? `Results for “${state.seedKeyword}”` : 'Showing high-potential GTM & SEO keyword ideas')}</small></div>
          <button type="button" className="mem-btn mem-btn-sm" onClick={() => draw((m) => { m.section = 'rank-tracking'; m.notice = ''; })}>View Rank Tracking ↗</button>
        </div>
        <Table head={['Keyword', 'Volume', 'KD %', 'CPC', 'Intent', 'Trend', 'Action']}>
          {state.keywordIdeas.map((item) => {
            const isTracked = tracked.has(item.keyword.toLowerCase());
            return (
              <tr key={item.keyword}>
                <td><strong>{item.keyword}</strong></td>
                <td className="seo-num">{item.volume.toLocaleString()}</td>
                <td><span className={`seo-pill ${item.kd <= 30 ? 'seo-pill--easy' : item.kd <= 55 ? 'seo-pill--med' : 'seo-pill--hard'}`}>{item.kd} · {item.kd <= 30 ? 'Easy' : item.kd <= 55 ? 'Medium' : 'Hard'}</span></td>
                <td className="seo-num">{item.cpc}</td>
                <td><span className={`seo-pill ${INTENT[item.intent] ?? 'seo-pill--neutral'}`}>{item.intent}</span></td>
                <td><Sparkline points={item.trend} /></td>
                <td>
                  <button type="button" className={`mem-btn mem-btn-sm ${isTracked ? '' : 'mem-btn-primary'}`} disabled={isTracked} onClick={() => draw((m) => trackKeyword(m, { keyword: item.keyword, position: 9, delta: 3, best: 9, volume: item.volume, url: '/', device: 'Desktop' }))}>
                    {isTracked ? 'Tracked' : '＋ Track'}
                  </button>
                </td>
              </tr>
            );
          })}
        </Table>
      </section>
    </>
  );
}

export function Backlinks({ model, draw }: Props) {
  const links = model.state.backlinks;
  const dofollow = links.filter((b) => b.type === 'DoFollow').length;
  const fresh = links.filter((b) => b.status === 'New').length;
  return (
    <>
      <section className="seo-kpi-grid">
        <Kpi label="Domain Rating" value="64" note="+4 this month" tone="up" />
        <Kpi label="Referring Domains" value={links.length} note={`+${fresh} new`} tone="up" />
        <Kpi label="DoFollow Links" value={dofollow} note={`${Math.round((dofollow / Math.max(1, links.length)) * 100)}% of total`} />
        <Kpi label="Avg. Source DR" value={Math.round(links.reduce((sum, b) => sum + b.dr, 0) / Math.max(1, links.length))} note="High editorial trust" />
      </section>
      <form className="mem-form-card" onSubmit={handle((form) => {
        const sourceDomain = field(form, 'sourceDomain').replace(/^https?:\/\//, '');
        const anchor = field(form, 'anchor');
        if (!sourceDomain || !anchor) return;
        draw((m) => {
          m.state.backlinks.unshift({ id: 'bl-' + uid().slice(0, 6), sourceDomain, sourcePage: '/article', dr: 72, anchor, target: '/', type: field(form, 'type'), status: 'New', firstSeen: 'Just now' });
          save(m, `Added backlink from ${sourceDomain}.`);
        });
      })}>
        <div className="mem-form-header"><h3>Add backlink to monitor</h3></div>
        <div className="seo-step-inline">
          <input name="sourceDomain" placeholder="Source domain (e.g. techcrunch.com)" required maxLength={80} />
          <input name="anchor" placeholder="Anchor text" required maxLength={80} />
          <select name="type" style={selectStyle}><option>DoFollow</option><option>NoFollow</option></select>
          <button type="submit" className="mem-btn mem-btn-primary">＋ Add backlink</button>
        </div>
      </form>
      <section className="seo-card">
        <div className="flow-toolbar"><h2>Backlinks Profile</h2><small>{model.notice || 'Referring pages, authority ratings, and anchor distribution'}</small></div>
        <Table head={['Referring Page', 'DR', 'Anchor Text', 'Target', 'Type', 'First Seen']}>
          {links.map((b) => (
            <tr key={b.id}>
              <td><strong>{b.sourceDomain}</strong><div className="seo-mono">{b.sourcePage}</div></td>
              <td className="seo-num"><span className="seo-pill seo-pill--easy">{b.dr}</span></td>
              <td>{b.anchor}</td>
              <td className="seo-mono">{b.target}</td>
              <td><LinkType type={b.type} /></td>
              <td className="seo-num">{b.firstSeen}</td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
