'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ClientOnly } from '@/shared/components/ClientOnly';
import { NavIcon } from '@/shared/components/NavIcon';
import { useAssistant } from '../assistant/AssistantProvider';

interface Props {
  title: string;
  description: string;
  /** Shows the "Memory" crumb. */
  memory?: boolean;
  /** Feature pages get the wider board layout. */
  board?: boolean;
  jarvisButton?: boolean;
  children: ReactNode;
}

export function WorkspacePage({ title, description, memory, board = true, jarvisButton = true, children }: Props) {
  const { open, setOpen } = useAssistant();
  return (
    <div className={board ? 'workspace-shell board-content' : 'workspace-shell'}>
      <div className="utility-strip">
        <div className="breadcrumb">
          Workspace <span aria-hidden="true">/</span> {memory && (<><Link href="/memory">Memory</Link> <span aria-hidden="true">/</span></>)} <strong>{title}</strong>
        </div>
        <div className="utility-pills">
          <span className="status-pill"><span className="status-dot status-dot--dark" aria-hidden="true" />Local preview</span>
          <span className="status-pill"><span className="status-dot status-dot--red" aria-hidden="true" />AI connection pending</span>
          {jarvisButton && (
            <button type="button" className="pill-btn pill-btn-dark" data-open-jarvis aria-controls="jarvis-panel" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span aria-hidden="true">✦</span> Jarvis
            </button>
          )}
        </div>
      </div>
      <header className="page-header"><h1>{title}</h1><p>{description}</p></header>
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
