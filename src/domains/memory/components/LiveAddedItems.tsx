'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import type { LibraryView, SavedItem } from '../types';
import { ItemList } from './ItemViews';
import { Crumbs, DeleteItemDialog, PageHeader } from './LibraryParts';
import { formValues, SearchBox } from './parts';
import { ViewSwitch } from './ViewSwitch';
import { Gate, signOut } from './Gate';
import { ItemDetail } from './ItemDetail';
import { request, useLibrary } from './useLibrary';

interface Passage { evidence_id: string; passage: string; source: { title: string | null } }

export function LiveAddedItems() {
  const { library, signedOut, notice, change } = useLibrary();
  const [view, setView] = useState<LibraryView>('list');
  const [query, setQuery] = useState('');
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState<SavedItem | null>(null);
  const [passages, setPassages] = useState<{ query: string; found: Passage[] }>({ query: '', found: [] });

  const q = query.trim().toLowerCase();
  // Passages come from Contexo's own search, a moment after typing stops.
  useEffect(() => {
    if (q.length < 3) return;
    const timer = setTimeout(() => {
      void request<{ evidence?: Passage[] }>(`search?q=${encodeURIComponent(q)}`)
        .then((result) => setPassages({ query: q, found: result.evidence ?? [] }))
        .catch(() => {});
    }, 400);
    return () => clearTimeout(timer);
  }, [q]);

  const opened = library?.items.find((item) => item.id === openedId);
  const list = (library?.items ?? []).filter((item) => !q || [item.title, item.url, item.source].join(' ').toLowerCase().includes(q));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const get = formValues(form);
    if (!get('title') || (!get('url') && !get('notes'))) return;
    setAdding(false);
    if (await change('items', 'POST', { title: get('title'), url: get('url'), notes: get('notes'), collectionId: get('collectionId') }, `Saved “${get('title')}”.`)) form.reset();
  };

  return (
    <Gate ready={Boolean(library)} signedOut={signedOut} notice={notice}>
      <div className="cx-page">
        <SearchBox value={query} onChange={(value) => { setQuery(value); setOpenedId(null); }} placeholder="Search your saved items" />
        {opened ? (
          <>
            <Crumbs path={[{ name: 'Added Items', onClick: () => setOpenedId(null) }]} current={opened.title} onBack={() => setOpenedId(null)} />
            <ItemDetail key={opened.id} item={opened} />
          </>
        ) : (
          <>
            <PageHeader title="Added Items" description="Your latest saves and imports.">
              <button type="button" className="cx-btn" onClick={() => setAdding(true)}>Save item</button>
              <button type="button" className="cx-pill" onClick={() => void signOut()}>Sign out</button>
              <ViewSwitch view={view} onChange={setView} />
            </PageHeader>
            <p className="cx-status" role="status">{notice}</p>
            {list.length ? (
              <ItemList
                items={list}
                view={view}
                collections={library?.collections ?? []}
                live={{ addTo: (item, id) => void change(`collections/${id}/items`, 'POST', { itemId: item.id }, `Added “${item.title}”.`) }}
                onOpen={(item) => setOpenedId(item.id)}
                onPin={() => {}}
                onDelete={setDeleting}
              />
            ) : (
              <p className="cx-empty">{q ? 'No saved items match your search.' : 'No items here yet.'}</p>
            )}
            {q.length >= 3 && passages.query === q && passages.found.length > 0 && (
              <section aria-label="Matching passages">
                <h2>Matching passages</h2>
                <ul className="cx-rows">
                  {passages.found.map((hit) => <li key={hit.evidence_id} className="cx-job"><p>{hit.source.title ?? 'Untitled'}</p><small>{hit.passage}</small></li>)}
                </ul>
              </section>
            )}
          </>
        )}

        <DeleteItemDialog item={deleting} onCancel={() => setDeleting(null)} onConfirm={() => { if (deleting) void change(`items/${deleting.id}`, 'DELETE', undefined, `Deleted “${deleting.title}”.`); setDeleting(null); }} />

        <Dialog open={adding} title="Save to Added Items" onClose={() => setAdding(false)}>
          <form onSubmit={(event) => void submit(event)}>
            <div className="mem-form-grid">
              <label className="mem-field full">Title<input name="title" maxLength={500} required /></label>
              <label className="mem-field full">Collection
                <select name="collectionId">
                  <option value="">General</option>
                  {library?.collections.filter((c) => c.name !== 'General').map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label className="mem-field full">Link<input name="url" type="url" maxLength={2000} placeholder="https://…" /></label>
              <label className="mem-field full">Notes or text (needed without a link)<textarea name="notes" rows={4} maxLength={20000} /></label>
            </div>
            <div className="mem-form-footer"><button type="submit" className="cx-btn">Save item</button></div>
          </form>
        </Dialog>
      </div>
    </Gate>
  );
}
