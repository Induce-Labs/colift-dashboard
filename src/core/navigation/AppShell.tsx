'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { NavIcon } from '@/shared/components/NavIcon';
import { cn } from '@/shared/lib/cn';
import { AssistantProvider, useAssistant } from '../assistant/AssistantProvider';
import { JarvisPanel } from '../assistant/JarvisPanel';
import { ThemeToggle } from '../theme/ThemeToggle';
import { useThemeSync } from '../theme/useTheme';
import { GlideNav } from './GlideNav';
import { chooseMenu, closePeeked, NavMenu } from './NavMenu';
import { NavPreview, useNavPreview, type PagePreviews } from './NavPreview';
import { ScrollPill } from './ScrollPill';
import { agentPages, hashRoutes, inMenu, memoryPages, menuHeadings, menuIds, menus, routeId, seoPages, workspacePages, type MenuId } from './routes';

interface Props { previews: PagePreviews; children: ReactNode }

export function AppShell({ previews, children }: Props) {
  return (
    <AssistantProvider>
      <Shell previews={previews}>{children}</Shell>
    </AssistantProvider>
  );
}

function Shell({ previews, children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const id = routeId(pathname);
  const { setOpen, open } = useAssistant();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(true);
  const [shownPath, setShownPath] = useState(pathname);
  const { preview, show, hold, hide } = useNavPreview(previews);
  useThemeSync();

  // Close overlays when the page changes.
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setSidebarOpen(false);
    if (pathname.startsWith('/agents/')) setAgentsOpen(true);
  }
  useEffect(() => setOpen(false), [pathname, setOpen]);

  // Leaving Memory or SEO forgets whether its dropdown was opened or closed by hand. A reload keeps it.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) for (const menu of menuIds) if (!inMenu(menu, routeId(pathname))) chooseMenu(menu, null);
    lastPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const forward = () => {
      const target = hashRoutes[window.location.hash.slice(1)];
      if (target) router.replace(target);
    };
    forward();
    window.addEventListener('hashchange', forward);
    return () => window.removeEventListener('hashchange', forward);
  }, [router]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setSidebarOpen(false);
      setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setOpen]);

  const focusJarvis = () => {
    setSidebarOpen(false);
    if (id !== 'overview') return setOpen(true);
    document.querySelector('#jarvis-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.querySelector<HTMLTextAreaElement>('#message')?.focus();
  };

  const link = (page: string, label: string) => (
    <Link key={page} className="nav-link" href={hashRoutes[page] ?? '/'} aria-current={page === id ? 'page' : undefined} onClick={() => { setSidebarOpen(false); for (const menu of menuIds) chooseMenu(menu, inMenu(menu, page) ? true : null); }}>
      <span className="nav-icon" aria-hidden="true"><NavIcon id={page} /></span>
      <span>{label}</span>
    </Link>
  );

  const dropdown = (menu: MenuId, label: string) => (
    <NavMenu key={menu} menu={menu} label={label} current={id}>
      {menus[menu].map(([page, name]) => (
        <Fragment key={page}>
          {menuHeadings[page] && <p className="nav-heading">{menuHeadings[page]}</p>}
          {link(page, name)}
        </Fragment>
      ))}
    </NavMenu>
  );

  const context = [...memoryPages, ...agentPages, ...seoPages, ...workspacePages, ['memory', 'Memory'], ['analytics', 'Analytics'], ['overview', 'Overview']].find(([page]) => page === id)?.[1] ?? 'Overview';

  return (
    <div className="layout" id="app-layout">
      <header className="mobile-topbar" aria-label="Mobile navigation">
        <Link className="mobile-brand" href="/" aria-label="coLift Overview"><Logo /></Link>
        <div className="mobile-topbar-actions">
          <button type="button" className="pill-btn pill-btn-dark" aria-controls="jarvis-panel" aria-expanded={open} onClick={focusJarvis}>
            <span aria-hidden="true">✦</span> Jarvis
          </button>
          <ThemeToggle />
          <button type="button" className="icon-button mobile-menu-btn" aria-label="Toggle navigation menu" aria-controls="sidebar-nav" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" /></svg>
          </button>
        </div>
      </header>

      <div className="sidebar-backdrop" hidden={!sidebarOpen} onClick={() => setSidebarOpen(false)} />

      <aside className={cn('sidebar', sidebarOpen && 'is-open')} id="sidebar-nav" onPointerLeave={closePeeked}>
        <div className="sidebar-top">
          <Link className="brand" href="/" aria-label="coLift Overview"><Logo /></Link>
          <ThemeToggle />
          <button type="button" className="icon-button sidebar-close-btn" aria-label="Close navigation menu" onClick={() => setSidebarOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          </button>
        </div>
        <GlideNav onPeek={show} onHold={hold} onLeave={hide}>
          <p className="nav-heading">Workspace</p>
          {link('overview', 'Overview')}
          {dropdown('memory', 'Memory')}
          {workspacePages.map(([page, label]) => link(page, label))}
          <details open={agentsOpen} onToggle={(event) => setAgentsOpen(event.currentTarget.open)}>
            <summary>Agents</summary>
            <div className="agent-links">{agentPages.map(([page, label]) => (page === 'seo' ? dropdown(page, label) : link(page, label)))}</div>
          </details>
          <div className="analytics-link">{link('analytics', 'Analytics')}</div>
        </GlideNav>
        <ScrollPill of="navigation" />
        <div className="sidebar-footer">
          <button type="button" className="sidebar-pinned-card" onClick={focusJarvis}>
            <span className="valley-goal-thumb" aria-hidden="true" />
            <span className="pinned-card-copy">
              <strong>Jarvis</strong>
              <small>Workspace assistant</small>
            </span>
            <span className="pinned-card-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </aside>

      <main id="workspace">{children}</main>
      <ScrollPill />
      <NavPreview preview={preview} />

      <div className="jarvis-backdrop" hidden={!open || id === 'overview'} onClick={() => setOpen(false)} />
      {id !== 'overview' && <JarvisPanel mode="drawer" context={context} />}
    </div>
  );
}

/** Both logos are on the page and CSS shows the right one, so switching theme never waits for an image. */
function Logo() {
  return ['dark', 'white'].map((ink) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={ink} src={`/brand/colift-logo-${ink}.png`} alt="coLift" className={`brand-logo brand-logo--${ink}`} width={80} height={22} />
  ));
}
