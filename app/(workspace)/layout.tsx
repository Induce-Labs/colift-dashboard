import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AppShell } from '@/core/navigation/AppShell';
import { themeScript } from '@/core/theme/theme';
import '@/shared/styles/globals.css';
import '@/shared/styles/dashboard/style.css';
import '@/shared/styles/dashboard/boards.css';
import '@/shared/styles/dashboard/workflows.css';
import '@/shared/styles/dashboard/memory.css';
import '@/shared/styles/dashboard/seo.css';
import '@/shared/styles/dashboard/experimental.css';
import '@/shared/styles/dashboard/dark.css';

export const metadata: Metadata = {
  title: 'coLift Dashboard',
  description: 'coLift growth workspace dashboard for campaigns, experiments, roadmap planning, and AI workspace assistance.',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23111111'/%3E%3Cpath d='M8 16a8 8 0 0 1 16 0' fill='none' stroke='%23ffffff' stroke-width='3.2' stroke-linecap='round'/%3E%3Cpath d='M10 23l6-5.5 6 5.5' fill='none' stroke='%23ffffff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
  },
};

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fragment+Mono&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="colift-dashboard valley-dashboard">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
