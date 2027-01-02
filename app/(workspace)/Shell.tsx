'use client';

import type { ReactNode } from 'react';
import { AppShell } from '@/core/navigation/AppShell';
import type { PagePreviews } from '@/core/navigation/NavPreview';

async function memoryPage(section?: string) {
  const { MemoryScreen } = await import('@/domains/memory');
  return <MemoryScreen section={section} />;
}

async function seoPage(section?: string) {
  const { SeoScreen } = await import('@/domains/agents/seo');
  return <SeoScreen section={section} />;
}

/** The page behind each sidebar link, as its route renders it. Loaded on the first hover. */
const previews: PagePreviews = {
  '/': async () => { const { OverviewScreen } = await import('@/core/overview/OverviewScreen'); return <OverviewScreen />; },
  '/memory': () => memoryPage(),
  '/memory/company-knowledge': () => memoryPage('company-knowledge'),
  '/memory/added-items': () => memoryPage('added-items'),
  '/memory/collections': () => memoryPage('collections'),
  '/memory/brain': () => memoryPage('brain'),
  '/memory/connectors': () => memoryPage('connectors'),
  '/memory/mcp': () => memoryPage('mcp'),
  '/todo': async () => { const { TodoScreen } = await import('@/features/todo'); return <TodoScreen />; },
  '/calendar': async () => { const { CalendarScreen } = await import('@/features/calendar'); return <CalendarScreen />; },
  '/tasks': async () => { const { TasksScreen } = await import('@/features/tasks'); return <TasksScreen />; },
  '/experimental-board': async () => { const { Board } = await import('./experimental-board/Board'); return <Board />; },
  '/sketchboard': async () => { const { SketchboardScreen } = await import('@/domains/sketchboard'); return <SketchboardScreen />; },
  '/agents/socials': async () => { const { SocialsScreen } = await import('@/domains/agents/socials'); return <SocialsScreen />; },
  '/agents/outcome': async () => { const { OutcomeScreen } = await import('@/domains/agents/outcome'); return <OutcomeScreen />; },
  '/agents/outbound': async () => { const { OutboundScreen } = await import('@/domains/agents/outbound'); return <OutboundScreen />; },
  '/agents/seo': () => seoPage(),
  '/agents/seo/search-console': () => seoPage('search-console'),
  '/agents/seo/rank-tracking': () => seoPage('rank-tracking'),
  '/agents/seo/site-audit': () => seoPage('site-audit'),
  '/agents/seo/keywords': () => seoPage('keywords'),
  '/agents/seo/ai-visibility': () => seoPage('ai-visibility'),
  '/agents/seo/domain-overview': () => seoPage('domain-overview'),
  '/agents/seo/backlinks': () => seoPage('backlinks'),
  '/agents/code': async () => { const { CodeScreen } = await import('@/domains/agents/code'); return <CodeScreen />; },
  '/agents/ads': async () => { const { AdsScreen } = await import('@/domains/agents/ads'); return <AdsScreen />; },
  '/analytics': async () => { const { AnalyticsScreen } = await import('@/features/analytics'); return <AnalyticsScreen />; },
};

/** Connects the sidebar to the pages; core never imports a module. */
export function Shell({ children }: { children: ReactNode }) {
  return <AppShell previews={previews}>{children}</AppShell>;
}
