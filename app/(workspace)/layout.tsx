import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AppShell } from '@/core/navigation/AppShell';
import '@/shared/styles/globals.css';
import { groups } from './_registry';

export const metadata: Metadata = { title: { default: 'coLift', template: '%s · coLift' } };

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  const navigation = groups.map(({ label, items }) => ({
    label,
    items: items.map(({ href, title }) => ({ href, title })),
  }));

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        {/* Blocking on purpose, so the theme is applied before first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/legacy/theme.js" />
      </head>
      <body>
        <AppShell groups={navigation}>{children}</AppShell>
      </body>
    </html>
  );
}
