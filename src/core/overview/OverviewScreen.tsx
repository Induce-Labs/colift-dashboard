'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { NavIcon } from '@/shared/components/NavIcon';
import { JarvisPanel } from '../assistant/JarvisPanel';
import { hashRoutes } from '../navigation/routes';
import { WorkspacePage } from '../page/WorkspacePage';
import { useTheme } from '../theme/useTheme';
import { drawMountains } from './drawMountains';

const quickAccess = [
  ['to-do', 'To-Do', 'See the next actions for your growth work.'],
  ['calendar', 'Calendar', 'See scheduled growth work across your workspace.'],
  ['experimental-board', 'Experimental Board', 'Map out growth experiments and connect their steps.'],
  ['sketch-board', 'Sketch Board', 'Develop image and video concepts.'],
] as const;

const agents = [
  ['socials', 'Socials', 'Plan work for social channels.', '#a99af4'],
  ['outcome', 'Outcome', 'Review growth outcomes.', '#83ceac'],
  ['outbound', 'Outbound', 'Plan outbound outreach.', '#85b6f9'],
  ['seo', 'SEO', 'Review search visibility and optimization opportunities.', '#f2bc79'],
  ['code', 'Code', 'Work on technical improvements.', 'var(--ink)'],
  ['ads', 'Ads', 'Plan and review paid campaigns.', '#eca5c4'],
] as const;

export function OverviewScreen() {
  return (
    <WorkspacePage title="Overview" description="Your growth workspace at a glance." memory board={false} jarvisButton={false}>
      <Overview />
    </WorkspacePage>
  );
}

function Overview() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();

  useEffect(() => {
    const draw = () => canvas.current && drawMountains(canvas.current, theme === 'dark');
    const frame = requestAnimationFrame(draw);
    window.addEventListener('resize', draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', draw);
    };
  }, [theme]);

  return (
    <>
      <section className="overview-banner valley-banner-frame" aria-labelledby="shortcuts-title">
        <div className="valley-banner-inner">
          <div className="banner-left">
            <div className="banner-section-header">
              <span className="banner-sparkle" aria-hidden="true">✦</span>
              <h2 id="shortcuts-title">Quick access</h2>
            </div>
            <div className="banner-list">
              {quickAccess.map(([id, label, description], index) => (
                <Link key={id} className="banner-step-card" href={hashRoutes[id]!}>
                  <span className="step-num" aria-hidden="true">{index + 1}</span>
                  <span className="step-body">
                    <strong>{label}</strong>
                    <span className="step-desc">{description}</span>
                  </span>
                  <span className="step-pill" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="banner-right"><JarvisPanel mode="embedded" context="Overview" /></div>
        </div>
      </section>
      <section className="hero">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="hero-copy">
          <h2>Make your next<br />growth move.</h2>
          <p>Plan campaigns, run experiments, and keep your customer context close.</p>
          <Link href="/memory">Open Memory <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="section-block" aria-labelledby="agents-section-title">
        <div className="section-header">
          <h2 id="agents-section-title" className="section-title">Agents</h2>
          <Link className="pill-btn" href="/analytics">Analytics <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="agent-cards-grid">
          {agents.map(([id, label, description, color]) => (
            <Link key={id} className="agent-card" href={hashRoutes[id]!}>
              <div className="agent-card-top">
                <span className="agent-card-label">
                  <span className="channel-dot" style={{ background: color }} aria-hidden="true" />
                  <span className="nav-icon" aria-hidden="true"><NavIcon id={id} /></span>
                </span>
                <span className="agent-card-arrow" aria-hidden="true">↗</span>
              </div>
              <div>
                <strong>{label}</strong>
                <p>{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
