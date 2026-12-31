'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { ThemeToggle } from '../theme/ThemeToggle';

export interface NavGroup {
  label: string;
  items: { href: string; title: string }[];
}

export function AppShell({ groups, children }: { groups: NavGroup[]; children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen md:grid md:grid-cols-[218px_minmax(0,1fr)]">
      <header className="flex h-13 items-center justify-between border-b border-line px-4 md:hidden">
        <Logo />
        <div className="flex gap-2">
          <ThemeToggle />
          <button type="button" aria-expanded={open} aria-controls="workspace-nav" onClick={() => setOpen(!open)} className="rounded-lg border border-line px-2.5 text-xs">
            Menu
          </button>
        </div>
      </header>

      <aside id="workspace-nav" className={cn('border-r border-line md:sticky md:top-0 md:block md:h-screen md:overflow-y-auto', !open && 'hidden')}>
        <div className="hidden items-center justify-between p-4 md:flex">
          <Logo />
          <ThemeToggle />
        </div>
        <nav aria-label="Workspace navigation" className="px-3 pb-4">
          {groups.map((group) => (
            <div key={group.label} className="mt-4">
              <p className="px-2 pb-1.5 text-[10px] font-medium tracking-widest text-muted uppercase">{group.label}</p>
              {group.items.map((item) => {
                const current = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn('block rounded-lg px-2 py-1.5 text-[12.5px]', current ? 'bg-active font-medium text-ink' : 'text-ink-nav hover:bg-hover')}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      <main className="min-w-0">
        <div className="mx-auto max-w-[1100px] px-5 py-6 md:px-10">{children}</div>
      </main>
    </div>
  );
}

function Logo() {
  return (
    // The current dashboard lives at "/" with its own root layout, so this is a full page load.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/" aria-label="coLift Overview">
      <Image src="/brand/colift-logo-dark.png" alt="coLift" width={80} height={22} className="dark:hidden" unoptimized />
      <Image src="/brand/colift-logo-white.png" alt="coLift" width={80} height={22} className="hidden dark:block" unoptimized />
    </a>
  );
}
