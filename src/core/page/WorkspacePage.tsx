'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ClientOnly } from '@/shared/components/ClientOnly';
import { NavIcon } from '@/shared/components/NavIcon';
import { useAssistant } from '../assistant/AssistantProvider';

interface Props {
  title: string;
  /** Leave out when the page renders its own header. */
  description?: string;
  /** The page this one sits under, shown as a crumb. */
  parent?: { title: string; href: string };
  /** Feature pages get the wider board layout. */
  board?: boolean;
  jarvisButton?: boolean;
  children: ReactNode;
}

export function WorkspacePage({ title, description, parent, board = true, jarvisButton = true, children }: Props) {
  const { open, setOpen } = useAssistant();
  return (
    <div className={board ? 'workspace-shell board-content' : 'workspace-shell'}>
      <div className="utility-strip">
        <div className="breadcrumb">
          Workspace <span aria-hidden="true">/</span> {parent && (<><Link href={parent.href}>{parent.title}</Link> <span aria-hidden="true">/</span></>)} <strong>{title}</strong>
        </div>
        <div className="utility-pills">
          {jarvisButton && (
            <button type="button" className="pill-btn pill-btn-dark" data-open-jarvis aria-controls="jarvis-panel" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span aria-hidden="true">✦</span> Jarvis
            </button>
          )}
        </div>
      </div>
      {description && <header className="page-header"><h1>{title}</h1><p>{description}</p></header>}
      <ClientOnly>{children}</ClientOnly>
    </div>
  );
}

/** The "coming soon" card used by modules that have no UI yet. */
export function PreviewPage({ id, title, description }: { id: string; title: string; description: string }) {
  return (
    <WorkspacePage title={title} description={description} board={false}>
      <section className="empty">
        <span className="empty-thumb" aria-hidden="true"><NavIcon id={id} /></span>
        <h2>{title} preview</h2>
        <p>Feature details will be added here.</p>
      </section>
    </WorkspacePage>
  );
}
