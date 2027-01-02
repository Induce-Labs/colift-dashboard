import { useState, type FormEvent } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import { SAMPLE_NOTION_PAGES } from '../constants/data';
import type { NotionChoice } from '../types';
import { ConnectorLogo } from './ConnectorLogo';
import { formValues } from './parts';

/** Chosen ids, and whether each one brings its subpages along. */
type Picks = Record<string, boolean>;

const newInside = (page: NotionChoice): number => (page.children ?? []).reduce((sum, child) => sum + (child.imported ? 0 : 1) + newInside(child), 0);
const idsInside = (page: NotionChoice): string[] => (page.children ?? []).flatMap((child) => [child.id, ...idsInside(child)]);
const everyPage = (pages: NotionChoice[]): NotionChoice[] => pages.flatMap((page) => [page, ...everyPage(page.children ?? [])]);

// shortcut: lists sample pages and imports nothing, until Notion is really connected.
export function NotionPicker() {
  const [open, setOpen] = useState(false);
  const [picks, setPicks] = useState<Picks>({});
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const count = Object.keys(picks).length;
  const pages = query ? everyPage(SAMPLE_NOTION_PAGES).filter((page) => page.title.toLowerCase().includes(query.toLowerCase())) : SAMPLE_NOTION_PAGES;

  const show = () => {
    setPicks({});
    setQuery('');
    setMessage('');
    setOpen(true);
  };
  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuery(formValues(event.currentTarget)('query'));
  };
  const pick = (page: NotionChoice, withSubpages: boolean | null) => {
    // A page taken with its subpages replaces any picks made inside it.
    const dropped = new Set([page.id, ...(withSubpages ? idsInside(page) : [])]);
    const rest = Object.fromEntries(Object.entries(picks).filter(([id]) => !dropped.has(id)));
    setPicks(withSubpages === null ? rest : { ...rest, [page.id]: withSubpages });
  };

  return (
    <div className="cx-import">
      <h3>Import from Notion</h3>
      <p>Import pages with their subpages, or save a database as a folder.</p>
      <button type="button" className="cx-btn" onClick={show}>Import from Notion</button>
      {!open && <p role="status">{message}</p>}
      <Dialog open={open} title="Choose from Notion" onClose={() => setOpen(false)}>
        {open && (
          <>
            <div className="cx-share">
              <button type="button" className="cx-btn" onClick={() => setMessage('Notion isn’t connected yet, so its window can’t open.')}><ConnectorLogo id="notion" />Share more from Notion</button>
              Can’t find a page? Share it here.
            </div>
            <form className="cx-find" onSubmit={search}>
              <input name="query" aria-label="Search Notion pages and databases" placeholder="Search pages and databases" />
              <button type="submit" className="cx-pill">Search</button>
            </form>
            <div className="cx-tree">
              {pages.map((page) => <PageRow key={page.id} page={page} picks={picks} onPick={pick} />)}
              {!pages.length && <p>Nothing shared matches “{query}”.</p>}
            </div>
            {count > 0 && (
              <div className="cx-dialog-actions">
                <button type="button" className="cx-pill" onClick={() => setOpen(false)}>Cancel</button>
                <button type="button" className="cx-btn" onClick={() => { setOpen(false); setMessage('Importing isn’t connected yet, so nothing was saved.'); }}>Import selected ({count})</button>
              </div>
            )}
            <p className="cx-note-line" role="status">{message}</p>
          </>
        )}
      </Dialog>
    </div>
  );
}

function PageRow({ page, picks, covered = false, onPick }: { page: NotionChoice; picks: Picks; covered?: boolean; onPick: (page: NotionChoice, withSubpages: boolean | null) => void }) {
  const [open, setOpen] = useState(false);
  const picked = page.id in picks;
  const fresh = page.imported ? newInside(page) : 0;
  // A saved page can still be ticked while something new sits inside it.
  const complete = Boolean(page.imported) && !fresh;
  return (
    <>
      <div className="cx-tree-row">
        <button type="button" aria-label={`${open ? 'Collapse' : 'Expand'} ${page.title}`} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '▾' : '▸'}</button>
        <label>
          <input type="checkbox" disabled={covered || complete} checked={covered || picked || complete} onChange={(e) => onPick(page, e.target.checked ? true : null)} />
          <span>{page.title}</span>
        </label>
        {fresh > 0 && !picked ? <small className="cx-tag">{fresh} new</small>
          : complete ? <small>✓ In coLift</small>
            : picked && page.type === 'page' && !covered ? <label><input type="checkbox" checked={picks[page.id]} onChange={(e) => onPick(page, e.target.checked)} />with subpages</label>
              : <small>{page.type === 'database' ? 'Database' : 'Page'}</small>}
      </div>
      {open && (
        <div className="cx-tree">
          {page.children?.map((child) => <PageRow key={child.id} page={child} picks={picks} covered={covered || Boolean(picks[page.id])} onPick={onPick} />)}
          {!page.children && <p>{page.type === 'database' ? 'No entries' : 'No subpages'}</p>}
        </div>
      )}
    </>
  );
}
