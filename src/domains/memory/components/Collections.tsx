'use client';

import Link from 'next/link';
import { useId, useRef, useState, type FormEvent } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import { uid, writeJson } from '@/shared/lib/storage';
import { collectionTone, GROUPS, plural, replaceItem } from '../services/formats';
import { getCollections, getCollectionsView, getSavedItems, KEYS } from '../services/store';
import type { Collection, LibraryView, SavedItem } from '../types';
import { Tile } from './AddedItems';
import { ItemList } from './ItemViews';
import { ConfirmDialog, Crumbs, DeleteItemDialog, focusBack, ItemPage, PageHeader } from './LibraryParts';
import { formValues, SearchBox } from './parts';
import { ViewSwitch } from './ViewSwitch';

export function Collections() {
  const [collections, setCollections] = useState(getCollections);
  const [items, setItems] = useState(getSavedItems);
  const [view, setView] = useState(getCollectionsView);
  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  // Built-in types live in Added Items; only the user's own collections are shown here.
  const own = collections.filter((c) => !c.builtin);
  const current = own.find((c) => c.id === openId);

  const open = (id: string | null) => {
    setOpenId(id);
    setNotice('');
    focusBack();
  };

  const saveCollections = (next: Collection[]) => {
    setCollections(next);
    writeJson(KEYS.collections, next);
  };

  const changeItem = (item: SavedItem, replacement: SavedItem | null, done: string) => {
    const next = replaceItem(items, item.id, replacement);
    setItems(next);
    writeJson(KEYS.contexto, next);
    setNotice(`${done} “${item.title}”.`);
  };

  const create = (name: string, description: string) => {
    const created = { id: 'col-' + uid().slice(0, 8), name, description, color: 'lavender', sheets: ['Notes', 'Clips'], glyph: '✦', builtin: false };
    saveCollections([...collections, created]);
    setCreating(false);
    open(created.id);
  };

  return (
    <div className="cx-page">
      {/* shortcut: this search only shows its UI, until the library is connected to Contexo. */}
      <SearchBox value={query} onChange={setQuery} placeholder="Search your saved items" />
      {current ? (
        <CollectionPage
          key={current.id}
          collection={current}
          items={items.flatMap((item) => [item, ...(item.files ?? [])]).filter((item) => item.collectionId === current.id)}
          own={own}
          notice={notice}
          onBack={() => open(null)}
          onPinItem={(item) => changeItem(item, { ...item, pinned: !item.pinned }, item.pinned ? 'Unpinned' : 'Pinned')}
          onDeleteItem={(item) => changeItem(item, null, 'Deleted')}
          onDelete={() => {
            saveCollections(collections.filter((c) => c.id !== current.id));
            open(null);
            setNotice(`Deleted collection “${current.name}”.`);
          }}
        />
      ) : (
        <>
          <PageHeader title="Collections" description="Group saved items around a project or purpose.">
            <ViewSwitch view={view} onChange={(next) => { setView(next); writeJson(KEYS.collectionsView, next); }} />
            <button type="button" className="cx-btn cx-btn--square" onClick={() => setCreating(true)}>Create collection</button>
          </PageHeader>
          <p className="cx-status" role="status">{notice}</p>
          {!own.length ? (
            <div className="cx-empty"><strong>Your Collections will appear here</strong>Create a collection to collect items for a project or goal.</div>
          ) : view === 'folder' ? (
            <div className="cx-grid">
              {own.map((c) => <Tile key={c.id} tone={collectionTone(c.id)} name={c.name} note={countIn(items, c.id)} onOpen={() => open(c.id)} />)}
            </div>
          ) : (
            <ul className="cx-collections">
              {own.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => open(c.id)}>
                    <span className={`cx-thumb cx-thumb--${collectionTone(c.id)}`} aria-hidden="true">{c.name.trim().charAt(0).toUpperCase()}</span>
                    <span className="cx-row-body"><strong>{c.name}</strong><span className="cx-row-detail">{c.description || 'No description yet'}</span></span>
                    <span className="cx-tag">{countIn(items, c.id)}</span>
                    <em>Open <span aria-hidden="true">→</span></em>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <CollectionDialog open={creating} title="Create a collection" action="Create collection" onClose={() => setCreating(false)} onSubmit={create} />
    </div>
  );
}

const countIn = (items: SavedItem[], id: string) => plural(items.flatMap((item) => [item, ...(item.files ?? [])]).filter((item) => item.collectionId === id).length, 'item');

function CollectionPage({ collection, items, own, notice, onBack, onPinItem, onDeleteItem, onDelete }: {
  collection: Collection; items: SavedItem[]; own: Collection[]; notice: string; onBack: () => void; onPinItem: (item: SavedItem) => void; onDeleteItem: (item: SavedItem) => void; onDelete: () => void;
}) {
  const options = useId();
  const menu = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'Items' | 'Extraction'>('Items');
  const [view, setView] = useState<LibraryView>('folder');
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null);
  const [deleting, setDeleting] = useState<SavedItem | null>(null);
  const opened = items.find((item) => item.id === openedId);
  const show = (id: string | null) => {
    setOpenedId(id);
    focusBack();
  };
  const choose = (next: 'edit' | 'delete') => {
    menu.current?.hidePopover();
    setDialog(next);
  };
  const root = { name: 'Collections', onClick: onBack };

  if (opened) {
    return (
      <>
        <Crumbs path={[root, { name: collection.name, onClick: () => show(null) }]} current={opened.title} onBack={() => show(null)} />
        <ItemPage item={opened} />
      </>
    );
  }

  return (
    <>
      <Crumbs path={[root]} current={collection.name} onBack={onBack} />
      <PageHeader title={collection.name} description={collection.description || 'No description'} count={plural(items.length, 'item')}>
        <Link className="cx-pill" href="/memory/brain">Open Brain</Link>
        <button type="button" className="cx-pill" popoverTarget={options}>Collection options</button>
        <div ref={menu} id={options} popover="auto" className="cx-menu cx-menu--below">
          <button type="button" onClick={() => choose('edit')}>Edit Collection</button>
          <button type="button" onClick={() => choose('delete')}>Delete Collection</button>
        </div>
      </PageHeader>
      <p className="cx-status" role="status">{notice}</p>
      <div className="cx-tabs" role="tablist" aria-label="Collection sections">
        {(['Items', 'Extraction'] as const).map((name) => <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => setTab(name)}>{name}</button>)}
      </div>

      {tab === 'Extraction' ? <Extraction items={items} /> : (
        <>
          {/* shortcut: search, sort and filters only show their UI, until the library is connected to Contexo. */}
          <div className="cx-filters">
            <input type="search" aria-label="Search this Collection" placeholder="Search this Collection" />
            <select aria-label="Sort items">{['Recently added', 'Recently updated', 'Name A–Z', 'Name Z–A'].map((name) => <option key={name}>{name}</option>)}</select>
            <select aria-label="Content type">{['All types', 'Links', 'Images', 'Text', 'PDFs'].map((name) => <option key={name}>{name}</option>)}</select>
            <select aria-label="Source">{['All sources', ...GROUPS.links!.map((group) => group.name)].map((name) => <option key={name}>{name}</option>)}</select>
            <ViewSwitch view={view} onChange={setView} />
          </div>
          {items.length
            ? <ItemList items={items} view={view} collections={own} inCollection onOpen={(item) => show(item.id)} onPin={onPinItem} onDelete={setDeleting} />
            : <div className="cx-empty"><strong>This Collection is empty</strong>Add saved items or folders from Added Items to get started.<br /><Link href="/memory/added-items">Go to Added Items</Link></div>}
        </>
      )}

      {/* shortcut: saving an edit only closes the dialog, until the library is connected to Contexo. */}
      <CollectionDialog open={dialog === 'edit'} title="Edit Collection" action="Save changes" collection={collection} onClose={() => setDialog(null)} onSubmit={() => setDialog(null)} />
      <ConfirmDialog open={dialog === 'delete'} title="Delete this Collection?" onCancel={() => setDialog(null)} onConfirm={onDelete}>{`“${collection.name}” will be deleted. Its items will remain in Added Items.`}</ConfirmDialog>
      <DeleteItemDialog item={deleting} onCancel={() => setDeleting(null)} onConfirm={() => { if (deleting) onDeleteItem(deleting); setDeleting(null); }} />
    </>
  );
}

/** Each item's way from saved to searchable. Nothing is extracted in the dashboard yet, so only the first step is done. */
function Extraction({ items }: { items: SavedItem[] }) {
  if (!items.length) return <p className="cx-status">No extraction jobs for this Collection yet.</p>;
  return (
    <ul className="cx-rows">
      {items.map((item) => (
        <li key={item.id} className="cx-job">
          <p>{item.title} <small>· {item.source}</small></p>
          <ol className="cx-steps"><li className="is-done">Saved</li><li>Not started</li><li>Index</li></ol>
        </li>
      ))}
    </ul>
  );
}

function CollectionDialog({ open, title, action, collection, onClose, onSubmit }: {
  open: boolean; title: string; action: string; collection?: Collection; onClose: () => void; onSubmit: (name: string, description: string) => void;
}) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    if (!get('name')) return;
    onSubmit(get('name'), get('description'));
    event.currentTarget.reset();
  };
  return (
    <Dialog open={open} title={title} onClose={onClose}>
      <form onSubmit={submit}>
        <label className="cx-line-field">Name<input name="name" maxLength={120} required pattern=".*\S.*" title="Enter a name for this Collection." defaultValue={collection?.name} /></label>
        <label className="cx-line-field">Description (optional)<textarea name="description" maxLength={1000} rows={3} defaultValue={collection?.description} /></label>
        <div className="cx-dialog-actions">
          <button type="button" className="cx-pill" onClick={onClose}>Cancel</button>
          <button type="submit" className="cx-btn">{action}</button>
        </div>
      </form>
    </Dialog>
  );
}
