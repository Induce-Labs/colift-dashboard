import { activeProject, save } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { SeoIcon } from './parts';

const groups = [
  { label: '', items: [['dashboard', 'Dashboard']] },
  { label: 'My Site', items: [['search-console', 'Search Console'], ['rank-tracking', 'Rank Tracking'], ['site-audit', 'Site Audit']] },
  { label: 'Research', items: [['keywords', 'Keywords'], ['ai-visibility', 'AI Visibility'], ['domain-overview', 'Domain Overview'], ['backlinks', 'Backlinks']] },
];

export function TopBar({ model, draw }: { model: SeoModel; draw: Draw }) {
  const { state } = model;
  const project = activeProject(state);
  return (
    <>
      <div className="seo-header-bar">
        <div className="seo-project-wrap">
          <div className="seo-project-pill">
            <span className="seo-project-avatar" aria-hidden="true">{(project.name || 'D')[0]!.toUpperCase()}</span>
            <label className="sr-only" htmlFor="seo-project-switcher">Active SEO project</label>
            <select
              id="seo-project-switcher"
              className="seo-project-select"
              value={project.id}
              onChange={(event) => draw((m) => {
                m.state.activeProjectId = event.target.value;
                const next = activeProject(m.state);
                m.state.analyzedDomain = next.domain;
                save(m, `Switched active project to ${next.name}.`);
              })}
            >
              {state.projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <span className="seo-project-domain">{project.domain}</span>
        </div>
        <div className="mem-actions">
          <button type="button" className="mem-btn" aria-expanded={model.settings} onClick={() => draw((m) => { m.settings = !m.settings; })}>
            <SeoIcon name="settings" /><span>Project settings</span>
          </button>
        </div>
      </div>
      <nav className="seo-nav-strip" aria-label="SEO workspace sections">
        {groups.map((group) => (
          <div key={group.label} className="seo-nav-group">
            {group.label && <span className="seo-nav-group-label">{group.label}</span>}
            {group.items.map(([id, label]) => (
              <button key={id} type="button" className="seo-nav-tab" aria-selected={model.section === id} onClick={() => draw((m) => { m.section = id!; m.notice = ''; })}>
                <SeoIcon name={id!} /><span>{label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
    </>
  );
}
