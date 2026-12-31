import Link from 'next/link';
import type { FormEvent, ReactNode } from 'react';
import { uid } from '@/shared/lib/storage';
import { activeProject, keywordsFromSeed, markStepDone, save, STEP_ORDER } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { bareDomain, Delta, field, Kpi, LinkType, SeoIcon, Table } from './parts';

type Props = { model: SeoModel; draw: Draw };
const ENDPOINT = 'https://mcp.colift.ai/v1/seo-memory/sse';

export function Dashboard({ model, draw }: Props) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div className="seo-subtabs" role="tablist" aria-label="Dashboard view tabs">
          {[['overview', 'Overview'], ['keywords', 'Keywords'], ['backlinks', 'Backlinks']].map(([id, label]) => (
            <button key={id} type="button" className="seo-subtab" role="tab" aria-selected={model.tab === id} onClick={() => draw((m) => { m.tab = id!; })}>{label}</button>
          ))}
        </div>
        {model.notice && <span className="mem-notice" style={{ margin: 0 }}>{model.notice}</span>}
      </div>
      {model.tab === 'overview' ? <Overview model={model} draw={draw} /> : model.tab === 'keywords' ? <Keywords model={model} draw={draw} /> : <Links model={model} draw={draw} />}
    </>
  );
}

function Overview({ model, draw }: Props) {
  const { state, bot } = model;
  return (
    <>
      {!state.bannerDismissed && (
        <section className="seo-chatbot-banner" aria-label="Chatbot integrations">
          <div className="seo-chatbot-left">
            <div className="seo-chatbot-icons" aria-hidden="true">
              <span className="seo-chatbot-badge"><SeoIcon name="gpt" /></span>
              <span className="seo-chatbot-badge"><SeoIcon name="claude" /></span>
            </div>
            <div>
              <strong>Use coLift SEO in ChatGPT or Claude</strong>
              <p>Research keywords and audit your site from the chatbot you already use.</p>
            </div>
          </div>
          <div className="seo-chatbot-actions">
            <button type="button" className="mem-btn mem-btn-sm" onClick={() => draw((m) => { m.bot = 'ChatGPT'; })}><SeoIcon name="gpt" /><span>Add to ChatGPT</span></button>
            <button type="button" className="mem-btn mem-btn-sm" onClick={() => draw((m) => { m.bot = 'Claude'; })}><SeoIcon name="claude" /><span>Add to Claude</span></button>
            <button type="button" className="icon-button" aria-label="Dismiss banner" onClick={() => draw((m) => { m.state.bannerDismissed = true; m.bot = null; save(m); })}>×</button>
          </div>
        </section>
      )}
      {bot && (
        <section className="mem-form-card">
          <div className="mem-form-header">
            <h3>Connect coLift SEO to {bot}</h3>
            <button type="button" className="mem-btn mem-btn-sm" onClick={() => draw((m) => { m.bot = null; })}>Close</button>
          </div>
          <p className="brain-inspector-sub" style={{ marginBottom: 10 }}>Use the coLift Memory MCP endpoint inside {bot} to run keyword research, inspect Search Console, and trigger audits directly from chat.</p>
          <div className="mcp-copy-box">
            <span className="mcp-copy-label">SEO & Memory MCP Endpoint</span>
            <div className="mcp-copy-row">
              <code>{ENDPOINT}</code>
              <button
                type="button"
                className="mem-btn mem-btn-sm mem-btn-primary"
                onClick={() => {
                  navigator.clipboard?.writeText(ENDPOINT).catch(() => {});
                  draw((m) => { m.bot = null; markStepDone(m, 'agent', `Copied endpoint for ${bot} and marked AI agent connected.`); });
                }}
              >
                Copy & mark connected
              </button>
            </div>
          </div>
        </section>
      )}
      <GetStarted model={model} draw={draw} />
    </>
  );
}

function GetStarted({ model, draw }: Props) {
  const { state } = model;
  const project = activeProject(state);
  const done = state.completedSteps.length;

  const submit = (handle: (form: HTMLFormElement) => void) => (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handle(event.currentTarget);
  };
  const skip = (id: string) => (
    <button
      type="button"
      className="seo-skip-btn"
      onClick={() => draw((m) => {
        if (!m.state.skippedSteps.includes(id)) m.state.skippedSteps.push(id);
        m.state.expandedStep = STEP_ORDER.slice(STEP_ORDER.indexOf(id) + 1).find((s) => !m.state.completedSteps.includes(s)) ?? null;
        save(m, 'Step skipped for now.');
      })}
    >
      Skip for now
    </button>
  );

  const steps: { id: string; icon: string; title: string; desc: string; body: () => ReactNode }[] = [
    {
      id: 'competitor', icon: 'domain-overview', title: 'Explore a competitor', desc: 'Find topics and links worth learning from.',
      body: () => (
        <>
          <label className="seo-step-form-label" htmlFor="seo-step-comp">Competitor domain</label>
          <form className="seo-step-inline" onSubmit={submit((form) => {
            const domain = bareDomain(field(form, 'domain'));
            if (domain) draw((m) => { m.state.analyzedDomain = domain; markStepDone(m, 'competitor', `Analyzed competitor ${domain}.`); m.section = 'domain-overview'; });
          })}>
            <input id="seo-step-comp" name="domain" placeholder="e.g. ahrefs.com" required />
            <button type="submit" className="mem-btn mem-btn-primary">Analyze competitor</button>
          </form>
        </>
      ),
    },
    {
      id: 'keywords', icon: 'bulb', title: 'Get keyword ideas', desc: 'Start from one keyword and see what people search for.',
      body: () => (
        <>
          <label className="seo-step-form-label" htmlFor="seo-step-seed">Seed keyword</label>
          <form className="seo-step-inline" onSubmit={submit((form) => {
            const seed = field(form, 'seed');
            if (seed) draw((m) => {
              m.state.seedKeyword = seed;
              m.state.keywordIdeas = keywordsFromSeed(seed);
              markStepDone(m, 'keywords', `Generated ${m.state.keywordIdeas.length} keyword ideas for “${seed}”.`);
              m.section = 'keywords';
            });
          })}>
            <input id="seo-step-seed" name="seed" placeholder="e.g. running shoes" defaultValue={state.seedKeyword} required />
            <button type="submit" className="mem-btn mem-btn-primary">Get keyword ideas</button>
          </form>
        </>
      ),
    },
    {
      id: 'audit', icon: 'site-audit', title: 'Audit your site', desc: 'Crawl for broken links, missing tags, and indexability problems.',
      body: () => (
        <>
          <label className="seo-step-form-label" htmlFor="seo-step-audit">Website URL to crawl</label>
          <form className="seo-step-inline" onSubmit={submit(() => draw((m) => { m.state.lastCrawl = 'Just now'; markStepDone(m, 'audit', 'Completed site audit crawl.'); m.section = 'site-audit'; }))}>
            <input id="seo-step-audit" name="url" placeholder="https://example.com" defaultValue={`https://${project.domain}`} required />
            <button type="submit" className="mem-btn mem-btn-primary">Run site audit</button>
          </form>
        </>
      ),
    },
    {
      id: 'agent', icon: 'terminal', title: 'Connect your AI agent', desc: 'Use coLift SEO inside Claude or your favorite agent.',
      body: () => (
        <div className="seo-step-inline">
          <button type="button" className="mem-btn mem-btn-primary" onClick={() => draw((m) => markStepDone(m, 'agent', 'Connected AI agent to coLift SEO.'))}>Mark agent connected</button>
          <Link className="mem-btn" href="/memory/mcp">Open Memory MCP ↗</Link>
        </div>
      ),
    },
    {
      id: 'teammate', icon: 'users', title: 'Invite a teammate', desc: 'Share the work, or keep things solo for now.',
      body: () => (
        <>
          <label className="seo-step-form-label" htmlFor="seo-step-email">Teammate email</label>
          <form className="seo-step-inline" onSubmit={submit((form) => {
            const email = field(form, 'email');
            if (email) draw((m) => { m.state.teammates.push(email); markStepDone(m, 'teammate', `Invited ${email} to coLift SEO.`); });
          })}>
            <input id="seo-step-email" type="email" name="email" placeholder="teammate@company.com" required />
            <button type="submit" className="mem-btn mem-btn-primary">Send invite</button>
          </form>
        </>
      ),
    },
    {
      id: 'projects', icon: 'projects', title: 'Working on multiple websites?', desc: 'Create another project, or let your AI agent set up a list of sites.',
      body: () => (
        <form className="seo-step-inline" onSubmit={submit((form) => {
          const name = field(form, 'name');
          const domain = field(form, 'domain').replace(/^https?:\/\//, '');
          if (!name || !domain) return;
          draw((m) => {
            const created = { id: 'proj-' + uid().slice(0, 6), name, domain, country: 'United States', engine: 'Google', crawlCadence: 'Weekly' };
            m.state.projects.push(created);
            m.state.activeProjectId = created.id;
            m.state.analyzedDomain = domain;
            markStepDone(m, 'projects', `Created project “${name}” (${domain}).`);
          });
        })}>
          <input name="name" placeholder="Project name (e.g. Docs site)" required maxLength={40} />
          <input name="domain" placeholder="docs.example.com" required maxLength={80} />
          <button type="submit" className="mem-btn mem-btn-primary">Create project</button>
        </form>
      ),
    },
  ];

  return (
    <section className="seo-card" aria-labelledby="seo-get-started-heading">
      <header className="seo-get-started-head">
        <div>
          <h2 id="seo-get-started-heading">Get started</h2>
          <p>Research competitors and keywords, audit your site, and connect your tools.</p>
        </div>
        <div className="seo-progress-wrap">
          <span className="seo-progress-label">{done} of 6 done</span>
          <div className="seo-progress-segments" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => <span key={i} className={`seo-progress-seg ${i < done ? 'is-done' : ''}`} />)}
          </div>
        </div>
      </header>
      <div className="seo-step-list">
        {steps.map((step) => {
          const isDone = state.completedSteps.includes(step.id);
          const expanded = state.expandedStep === step.id;
          return (
            <div key={step.id} className={`seo-step ${expanded ? 'is-expanded' : ''} ${isDone ? 'is-done' : ''}`}>
              <button type="button" className="seo-step-trigger" aria-expanded={expanded} onClick={() => draw((m) => { m.state.expandedStep = expanded ? null : step.id; save(m); })}>
                <span className="seo-step-icon"><SeoIcon name={isDone ? 'check' : step.icon} /></span>
                <span className="seo-step-text">
                  <span className="seo-step-title-row">
                    <strong>{step.title}</strong>
                    {isDone ? <span className="mem-badge mem-badge--active">Done</span> : state.skippedSteps.includes(step.id) ? <span className="mem-badge mem-badge--muted">Skipped</span> : null}
                  </span>
                  <small>{step.desc}</small>
                </span>
                <span className="seo-step-chevron"><SeoIcon name="chevron" /></span>
              </button>
              {expanded && <div className="seo-step-body">{step.body()}{skip(step.id)}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Keywords({ model, draw }: Props) {
  const { state } = model;
  return (
    <section className="seo-card">
      <div className="flow-toolbar">
        <div><h2>Tracked & researched keywords</h2><small>{state.trackedKeywords.length} tracked · {state.keywordIdeas.length} ideas</small></div>
        <button type="button" className="mem-btn mem-btn-sm mem-btn-primary" onClick={() => draw((m) => { m.section = 'keywords'; m.notice = ''; })}>Open Keyword Research ↗</button>
      </div>
      <Table head={['Keyword', 'Position', 'Volume', 'URL', 'SERP Feature']}>
        {state.trackedKeywords.map((row) => (
          <tr key={row.id}>
            <td><strong>{row.keyword}</strong></td>
            <td className="seo-num">#{row.position} <Delta value={row.delta} /></td>
            <td className="seo-num">{row.volume.toLocaleString()}</td>
            <td className="seo-mono">{row.url}</td>
            <td><span className="seo-pill seo-pill--neutral">{row.serp}</span></td>
          </tr>
        ))}
      </Table>
    </section>
  );
}

function Links({ model, draw }: Props) {
  const { state } = model;
  const dofollow = state.backlinks.filter((b) => b.type === 'DoFollow').length;
  return (
    <>
      <section className="seo-kpi-grid">
        <Kpi label="Domain Rating" value="64" note="+4 this month" tone="up" />
        <Kpi label="Referring Domains" value={state.backlinks.length} note="+2 new" tone="up" />
        <Kpi label="DoFollow Ratio" value={`${Math.round((dofollow / Math.max(1, state.backlinks.length)) * 100)}%`} note={`${dofollow} DoFollow links`} />
        <Kpi label="Top Linking DR" value="91" note="producthunt.com" />
      </section>
      <section className="seo-card">
        <div className="flow-toolbar">
          <div><h2>Recent backlinks</h2><small>{activeProject(state).domain}</small></div>
          <button type="button" className="mem-btn mem-btn-sm mem-btn-primary" onClick={() => draw((m) => { m.section = 'backlinks'; m.notice = ''; })}>Open Backlinks Explorer ↗</button>
        </div>
        <Table head={['Source', 'DR', 'Anchor', 'Target', 'Type']}>
          {state.backlinks.slice(0, 4).map((b) => (
            <tr key={b.id}>
              <td><strong>{b.sourceDomain}</strong><div className="seo-mono">{b.sourcePage}</div></td>
              <td className="seo-num"><span className="seo-pill seo-pill--easy">{b.dr}</span></td>
              <td>{b.anchor}</td>
              <td className="seo-mono">{b.target}</td>
              <td><LinkType type={b.type} /></td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
