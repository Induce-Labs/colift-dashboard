'use client';

import { useState, type FormEvent } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import { collectionTone, plural } from '../services/formats';
import type { LibraryView, SavedItem } from '../types';
import { Tile } from './AddedItems';
import { ItemList } from './ItemViews';
import { ConfirmDialog, Crumbs, DeleteItemDialog, PageHeader } from './LibraryParts';
import { formValues } from './parts';
import { ViewSwitch } from './ViewSwitch';
import { Gate } from './Gate';
import { ItemDetail } from './ItemDetail';
import { useLibrary } from './useLibrary';

export function LiveCollections() {
  const { library, signedOut, notice, change } = useLibrary();
  const [view, setView] = useState<LibraryView>('list');
  const [openId, setOpenId] = useState<string | null>(null);
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [deleting, setDeleting] = useState<SavedItem | null>(null);

  const collections = library?.collections ?? [];
  const current = collections.find((c) => c.id === openId);
  const items = current ? (library?.items ?? []).filter((item) => current.itemIds.includes(item.id)) : [];
  const opened = items.find((item) => item.id === openedId);

  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    const name = get('name');
    if (!name) return;
    event.currentTarget.reset();
    setCreating(false);
    void change('collections', 'POST', { name, description: get('description') }, `Created “${name}”.`);
  };

  return (
    <Gate ready={Boolean(library)} signedOut={signedOut} notice={notice}>
      <div className="cx-page">
        {current && opened ? (
          <>
            <Crumbs path={[{ name: 'Collections', onClick: () => setOpenId(null) }, { name: current.name, onClick: () => setOpenedId(null) }]} current={opened.title} onBack={() => setOpenedId(null)} />
            <ItemDetail key={opened.id} item={opened} />
          </>
        ) : current ? (
          <>
            <Crumbs path={[{ name: 'Collections', onClick: () => setOpenId(null) }]} current={current.name} onBack={() => setOpenId(null)} />
            <PageHeader title={current.name} description={current.description || 'No description'} count={plural(items.length, 'item')}>
              <button type="button" className="cx-pill" onClick={() => setRemoving(true)}>Delete Collection</button>
              <ViewSwitch view={view} onChange={setView} />
            </PageHeader>
            <p className="cx-status" role="status">{notice}</p>
            {items.length ? (
              <ItemList
                items={items}
                view={view}
                collections={collections}
                inCollection
                live={{
                  addTo: (item, id) => void change(`collections/${id}/items`, 'POST', { itemId: item.id }, `Added “${item.title}”.`),
                  remove: (item) => void change(`collections/${current.id}/items/${item.id}`, 'DELETE', undefined, `Removed “${item.title}”.`),
                }}
                onOpen={(item) => setOpenedId(item.id)}
                onPin={() => {}}
                onDelete={setDeleting}
              />
            ) : (
              <p className="cx-empty">This Collection is empty. Add items from Added Items.</p>
            )}
          </>
        ) : (
          <>
            <PageHeader title="Collections" description="Group saved items around a project or purpose.">
              <button type="button" className="cx-btn cx-btn--square" onClick={() => setCreating(true)}>Create collection</button>
            </PageHeader>
            <p className="cx-status" role="status">{notice}</p>
            {collections.length ? (
              <div className="cx-grid">
                {collections.map((c) => <Tile key={c.id} tone={collectionTone(c.id)} name={c.name} note={plural(c.itemIds.length, 'item')} onOpen={() => { setOpenId(c.id); setOpenedId(null); }} />)}
              </div>
            ) : (
              <p className="cx-empty">Your Collections will appear here.</p>
            )}
          </>
        )}

        <ConfirmDialog open={removing && Boolean(current)} title="Delete this Collection?" onCancel={() => setRemoving(false)} onConfirm={() => { if (current) void change(`collections/${current.id}`, 'DELETE', undefined, `Deleted “${current.name}”.`); setRemoving(false); setOpenId(null); }}>
          {current && `“${current.name}” will be deleted. Its items will remain in Added Items.`}
        </ConfirmDialog>
        <DeleteItemDialog item={deleting} onCancel={() => setDeleting(null)} onConfirm={() => { if (deleting) void change(`items/${deleting.id}`, 'DELETE', undefined, `Deleted “${deleting.title}”.`); setDeleting(null); }} />
        <Dialog open={creating} title="Create a collection" onClose={() => setCreating(false)}>
          <form onSubmit={create}>
            <label className="cx-line-field">Name<input name="name" maxLength={120} required /></label>
            <label className="cx-line-field">Description (optional)<textarea name="description" maxLength={1000} rows={3} /></label>
            <div className="cx-dialog-actions"><button type="submit" className="cx-btn">Create collection</button></div>
          </form>
        </Dialog>
      </div>
    </Gate>
  );
}
