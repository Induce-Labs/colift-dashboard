import '../../styles/style.css';
import '../../styles/boards.css';
import '../../styles/workflows.css';
import '../../styles/memory.css';
import '../../styles/seo.css';
import '../../styles/experimental.css';
import '../../styles/dark.css';

export const metadata = {
  title: 'coLift Dashboard',
  description: 'coLift growth workspace dashboard for campaigns, experiments, roadmap planning, and AI workspace assistance.',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23111111'/%3E%3Cpath d='M8 16a8 8 0 0 1 16 0' fill='none' stroke='%23ffffff' stroke-width='3.2' stroke-linecap='round'/%3E%3Cpath d='M10 23l6-5.5 6 5.5' fill='none' stroke='%23ffffff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }) {
  return (
    // theme.js sets data-theme on <html> before React loads.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fragment+Mono&display=swap" rel="stylesheet" />
        {/* Blocking on purpose, so the theme is applied before first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/legacy/theme.js" />
      </head>
      <body className="colift-dashboard valley-dashboard">{children}</body>
    </html>
  );
}
