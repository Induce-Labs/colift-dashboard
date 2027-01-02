import type { ReactNode } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import type { SavedItem } from '../types';
import { providerOf, isFolder } from '../services/formats';

/** The button that was clicked disappears with its page, so the way back takes the focus. */
export const focusBack = () => requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('.cx-back')?.focus());

export interface Crumb { name: string; onClick: () => void }

/** Back, then the path to the page on screen. */
export function Crumbs({ path, current, onBack }: { path: Crumb[]; current: string; onBack: () => void }) {
  return (
    <div className="cx-crumbs">
      <button type="button" className="cx-back" onClick={onBack}><span aria-hidden="true">←</span> Back</button>
      <nav aria-label="Folder path">
        {path.map(({ name, onClick }, index) => <span key={index}><button type="button" onClick={onClick}>{name}</button> <span aria-hidden="true">›</span></span>)}
        <strong aria-current="page">{current}</strong>
      </nav>
    </div>
  );
}

export function PageHeader({ title, description, count, children }: { title: string; description: string; count?: string; children?: ReactNode }) {
  return (
    <header className="cx-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
        {count && <p className="cx-count">{count}</p>}
      </div>
      {children && <div className="cx-header-actions">{children}</div>}
    </header>
  );
}

/** One saved item on a page of its own. */
export function ItemPage({ item }: { item: SavedItem }) {
  return (
    <>
      <PageHeader title={item.title} description={[item.source, item.savedAt].filter(Boolean).join(' · ')}>
        {/^https?:\/\//i.test(item.url) && <a className="cx-btn" href={item.url} target="_blank" rel="noreferrer">Open link ↗</a>}
      </PageHeader>
      <div className="cx-note">
        <p>{item.snippet}</p>
        {item.url && <small>{item.url}</small>}
      </div>
    </>
  );
}

export function ConfirmDialog({ open, title, action = 'Delete', children, onCancel, onConfirm }: { open: boolean; title: string; action?: string; children: ReactNode; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Dialog open={open} title={title} onClose={onCancel}>
      <p className="cx-dialog-text">{children}</p>
      <div className="cx-dialog-actions">
        <button type="button" className="cx-pill" onClick={onCancel}>Cancel</button>
        <button type="button" className="cx-btn" onClick={onConfirm}>{action}</button>
      </div>
    </Dialog>
  );
}

export function DeleteItemDialog({ item, onCancel, onConfirm }: { item: SavedItem | null; onCancel: () => void; onConfirm: () => void }) {
  return (
    <ConfirmDialog open={Boolean(item)} title={item && isFolder(item) ? 'Delete this folder?' : 'Delete this item?'} onCancel={onCancel} onConfirm={onConfirm}>
      {item && (isFolder(item)
        ? `“${item.title}” and everything imported into it will be deleted from coLift. The original in ${providerOf(item) === 'Notion' ? 'Notion' : 'Google Drive'} is not touched.`
        : `“${item.title}” will be permanently deleted from Added Items and every Collection.`)}
    </ConfirmDialog>
  );
}
