'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import { uid, writeJson } from '@/shared/lib/storage';
import { GROUPS, groupOf, isFolder, plural, replaceItem, typeTone } from '../services/formats';
import { getAddedView, getCollections, getSavedItems, KEYS } from '../services/store';
import type { FolderTone, LibraryView, SavedItem } from '../types';
import { FolderCard, PlusIcon } from './FolderCard';
import { ItemList } from './ItemViews';
import { Crumbs, DeleteItemDialog, focusBack, ItemPage, PageHeader } from './LibraryParts';
import { formValues, SearchBox } from './parts';
import { ViewSwitch } from './ViewSwitch';

/** A type, and within it one of its fixed groups or one imported folder. */
interface Place { type: string; group?: string; parent?: string }

export function AddedItems() {
  const [items, setItems] = useState(getSavedItems);
  const [collections] = useState(getCollections);
  const [view, setView] = useState(getAddedView);
  const [insideView, setInsideView] = useState<LibraryView>('folder');
  const [type, setType] = useState('all');
  const [place, setPlace] = useState<Place | null>(null);
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState('');
  const [deleting, setDeleting] = useState<SavedItem | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const byId = new Map(collections.map((c) => [c.id, c]));
  const types = collections.filter((c) => c.builtin);
  const everything = items.flatMap((item) => [item, ...(item.files ?? [])]);

  const q = query.trim().toLowerCase();
  // Search covers every item, so it steps out of the folder until it is cleared.
  const inside = q ? null : place;
  const current = inside ? byId.get(inside.type) : undefined;
  const group = inside ? GROUPS[inside.type]?.find((g) => g.id === inside.group) : undefined;
  const parent = inside?.parent ? items.find((item) => item.id === inside.parent) : undefined;
  const opened = everything.find((item) => item.id === openedId);

  const persist = (next: SavedItem[], message: string) => {
    setItems(next);
    writeJson(KEYS.contexto, next);
    setNotice(message);
  };

  const moved = () => {
    setNotice('');
    focusBack();
  };
  const visit = (next: Place | null) => {
    setPlace(next);
    setOpenedId(null);
    setQuery('');
    moved();
  };
  const open = (item: SavedItem) => {
    if (isFolder(item)) return visit({ type: item.collectionId, parent: item.id });
    setOpenedId(item.id);
    moved();
  };
  const goBack = () => {
    if (!opened) return visit(inside && (group || parent) ? { type: inside.type } : null);
    setOpenedId(null);
    moved();
  };

  const changeView = (next: LibraryView) => {
    if (inside) return setInsideView(next);
    setView(next);
    writeJson(KEYS.addedView, next);
    if (next === 'folder') setQuery('');
  };

  const openForm = () => {
    setAdding(true);
    const target = parent ? 'other-formats' : (inside?.type ?? type);
    requestAnimationFrame(() => {
      if (!form.current) return;
      if (target !== 'all') (form.current.elements.namedItem('collectionId') as HTMLSelectElement).value = target;
      (form.current.elements.namedItem('title') as HTMLInputElement).focus();
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    const title = get('title');
    const snippet = get('snippet');
    if (!title || !snippet) return;
    const item = { id: 'ctx-' + uid().slice(0, 8), title, collectionId: get('collectionId'), source: get('source') || 'Saved', url: get('url'), snippet, savedAt: 'Just now', pinned: false };
    event.currentTarget.reset();
    setAdding(false);
    persist(parent ? replaceItem(items, parent.id, { ...parent, files: [item, ...(parent.files ?? [])] }) : [item, ...items], `Saved “${title}” to ${parent?.title ?? 'Added Items'}.`);
  };

  const trail: { name: string; to: Place | null }[] = [{ name: 'Added Items', to: null }];
  if (inside && current) {
    trail.push({ name: current.name, to: { type: inside.type } });
    const name = group?.name ?? parent?.title;
    if (name) trail.push({ name, to: inside });
  }
  if (opened) trail.push({ name: opened.title, to: inside });

  let description = 'Your latest saves and imports.';
  if (parent) description = 'Files saved in this folder.';
  else if (group && current) description = `Saved in ${current.name}.`;
  else if (current) description = current.description;

  // Searching looks through the items, so it always shows the list.
  const shown: LibraryView = inside ? insideView : q ? 'list' : view;
  const groups = inside && !group ? GROUPS[inside.type] : undefined;
  let list: SavedItem[];
  if (q) list = everything.filter((item) => (type === 'all' || item.collectionId === type) && [item.title, item.snippet, item.source, item.url, byId.get(item.collectionId)?.name].join(' ').toLowerCase().includes(q));
  else if (parent) list = parent.files ?? [];
  else if (inside) list = items.filter((item) => item.collectionId === inside.type && (!group || groupOf(item) === group.id));
  else list = items.filter((item) => type === 'all' || item.collectionId === type);

  const saveButton = <button type="button" className="cx-btn" onClick={openForm}><PlusIcon />Save item</button>;

  return (
    <div className="cx-page">
      <SearchBox value={query} onChange={(value) => { setQuery(value); setOpenedId(null); }} placeholder="Search your saved items" />
      {trail.length > 1 && <Crumbs path={trail.slice(0, -1).map(({ name, to }) => ({ name, onClick: () => visit(to) }))} current={trail.at(-1)!.name} onBack={goBack} />}
      {!opened && <PageHeader title={trail.at(-1)!.name} description={description}>{inside && saveButton}<ViewSwitch view={shown} onChange={changeView} /></PageHeader>}
      <p className="cx-status" role="status">{notice}</p>

      {opened ? (
        <ItemPage item={opened} />
      ) : (
        <>
          {!inside && shown === 'list' && (
            <div className="cx-toolbar">
              <div className="cx-chips" role="group" aria-label="Filter by type">
                {[{ id: 'all', name: 'All' }, ...types].map((entry) => (
                  <button key={entry.id} type="button" className="cx-chip" aria-pressed={entry.id === type} onClick={() => setType(entry.id)}>{entry.name}</button>
                ))}
              </div>
              {saveButton}
            </div>
          )}
          {shown === 'folder' && !inside ? (
            <div className="cx-grid">
              {types.map((entry) => <Tile key={entry.id} tone={typeTone(entry.id)} name={entry.name} note={entry.description} onOpen={() => visit({ type: entry.id })} />)}
            </div>
          ) : shown === 'folder' && inside && groups ? (
            <div className="cx-grid">
              {groups.map((entry) => <Tile key={entry.id} tone={typeTone(inside.type)} name={entry.name} note={plural(list.filter((item) => groupOf(item) === entry.id).length, 'item')} onOpen={() => visit({ type: inside.type, group: entry.id })} />)}
            </div>
          ) : !list.length ? (
            <p className="cx-empty">{q ? 'No saved items match your search.' : 'No items here yet.'}</p>
          ) : (
            <ItemList items={list} view={shown} collections={collections.filter((c) => !c.builtin)} onOpen={open} onPin={(item) => persist(replaceItem(items, item.id, { ...item, pinned: !item.pinned }), `${item.pinned ? 'Unpinned' : 'Pinned'} “${item.title}”.`)} onDelete={setDeleting} />
          )}
        </>
      )}

      <DeleteItemDialog
        item={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) persist(replaceItem(items, deleting.id, null), `Deleted “${deleting.title}”.`);
          setDeleting(null);
        }}
      />

      <Dialog open={adding} title={`Save to ${parent?.title ?? 'Added Items'}`} onClose={() => setAdding(false)}>
        <form ref={form} onSubmit={submit}>
          <div className="mem-form-grid">
            <label className="mem-field full">Title<input name="title" maxLength={120} required placeholder="e.g. Pricing page tear-down notes" /></label>
            <label className="mem-field">Collection
              {/* Folders are one level deep, so a folder cannot be saved inside another. */}
              <select name="collectionId">{collections.filter((c) => !parent || c.id !== 'imported-folders').map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
            </label>
            <label className="mem-field">Source<input name="source" maxLength={50} placeholder="e.g. LinkedIn, Notion, PDF" defaultValue="Web" /></label>
            <label className="mem-field full">Link or path (optional)<input name="url" maxLength={200} placeholder="https://…" /></label>
            <label className="mem-field full">Notes / excerpt<textarea name="snippet" rows={3} maxLength={500} required placeholder="Key insight, quote, or summary to remember…" /></label>
          </div>
          <div className="mem-form-footer"><button type="submit" className="cx-btn">Save item</button></div>
        </form>
      </Dialog>
    </div>
  );
}

export function Tile({ onOpen, ...card }: { tone: FolderTone; name: string; note: string; onOpen: () => void }) {
  return (
    <div className="cx-folder-cell">
      <button type="button" className="cx-folder-open" onClick={onOpen}><FolderCard {...card} /></button>
    </div>
  );
}
