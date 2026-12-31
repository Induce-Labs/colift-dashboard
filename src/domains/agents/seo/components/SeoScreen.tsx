'use client';

import { Fragment, useState } from 'react';
import { WorkspacePage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';
import { activeProject, readSeoState, save } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { AiVisibility } from './AiVisibility';
import { Dashboard } from './Dashboard';
import { DomainOverview } from './DomainOverview';
import { Backlinks, Keywords, RankTracking } from './Research';
import { SearchConsole, SiteAudit } from './Site';
import { TopBar } from './TopBar';

const views: Record<string, (props: { model: SeoModel; draw: Draw }) => React.ReactNode> = {
  dashboard: Dashboard,
  'search-console': SearchConsole,
  'rank-tracking': RankTracking,
  'site-audit': SiteAudit,
  keywords: Keywords,
  'ai-visibility': AiVisibility,
  'domain-overview': DomainOverview,
  backlinks: Backlinks,
};

export function SeoScreen() {
  return (
    <WorkspacePage title={manifest.title} description={manifest.description}>
      <SeoAgent />
    </WorkspacePage>
  );
}

function SeoAgent() {
  const [model, setModel] = useState<SeoModel>(() => ({ state: readSeoState(), section: 'dashboard', tab: 'overview', settings: false, bot: null, notice: '', rev: 0 }));
  const draw: Draw = (change) => {
    const next = structuredClone(model);
    change(next);
    next.rev++;
    setModel(next);
  };
  const View = views[model.section] ?? Dashboard;
  const project = activeProject(model.state);

  return (
    <div className="seo-root">
      <Fragment key={model.rev}>
        <TopBar model={model} draw={draw} />
        {model.settings && (
          <form
            className="mem-form-card"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const get = (name: string) => String(data.get(name) ?? '').trim();
              draw((m) => {
                const current = activeProject(m.state);
                current.name = get('name') || current.name;
                current.domain = get('domain').replace(/^https?:\/\//, '') || current.domain;
                current.country = get('country');
                current.crawlCadence = get('crawlCadence');
                m.state.analyzedDomain = current.domain;
                m.settings = false;
                save(m, `Saved settings for ${current.name}.`);
              });
            }}
          >
            <div className="mem-form-header">
              <h3>Project settings · {project.name}</h3>
              <button type="button" className="mem-btn mem-btn-sm" onClick={() => draw((m) => { m.settings = false; })}>Close</button>
            </div>
            <div className="mem-form-grid">
              <label className="mem-field">Project name<input name="name" maxLength={50} required defaultValue={project.name} /></label>
              <label className="mem-field">Primary domain<input name="domain" maxLength={80} required defaultValue={project.domain} /></label>
              <label className="mem-field">Target country
                <select name="country" defaultValue={project.country}>{['United States', 'United Kingdom', 'India', 'Canada', 'Germany', 'Global'].map((c) => <option key={c}>{c}</option>)}</select>
              </label>
              <label className="mem-field">Crawl cadence
                <select name="crawlCadence" defaultValue={project.crawlCadence}>{['Daily', 'Weekly', 'Bi-weekly', 'Manual'].map((c) => <option key={c}>{c}</option>)}</select>
              </label>
            </div>
            <div className="mem-form-footer">
              <button type="button" className="mem-btn" onClick={() => draw((m) => { m.settings = false; })}>Cancel</button>
              <button type="submit" className="mem-btn mem-btn-primary">Save settings</button>
            </div>
          </form>
        )}
        <View model={model} draw={draw} />
      </Fragment>
    </div>
  );
}
