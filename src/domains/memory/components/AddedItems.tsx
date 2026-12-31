'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { uid, writeJson } from '@/shared/lib/storage';
import { getCollections, getSavedItems, KEYS } from '../services/store';
import type { SavedItem } from '../types';
import { Chips, FolderGlyph, formValues, SearchBox } from './parts';

export function AddedItems() {
  const [items, setItems] = useState(getSavedItems);
  const [collections] = useState(getCollections);
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState('');
  const titleInput = useRef<HTMLInputElement>(null);
  const byId = new Map(collections.map((c) => [c.id, c]));

  const persist = (next: SavedItem[], message: string) => {
    setItems(next);
    writeJson(KEYS.contexto, next);
    setNotice(message);
  };

  const toggleForm = () => {
    setAdding(!adding);
    if (!adding) requestAnimationFrame(() => titleInput.current?.focus());
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const get = formValues(form);
    const title = get('title');
    const snippet = get('snippet');
    if (!title || !snippet) return;
    const item = { id: 'ctx-' + uid().slice(0, 8), title, collectionId: get('collectionId'), source: get('source') || 'Saved', url: get('url'), snippet, savedAt: 'Just now', pinned: false };
    form.reset();
    setAdding(false);
    persist([item, ...items], `Saved “${title}” to Added Items.`);
  };

  const q = query.trim().toLowerCase();
  const visible = [...items]
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))
    .filter((item) => {
      if (active !== 'all' && item.collectionId !== active) return false;
      return !q || [item.title, item.snippet, item.source, item.url, byId.get(item.collectionId)?.name].join(' ').toLowerCase().includes(q);
    });

  return (
    <>
      <div className="mem-topbar">
        <SearchBox value={query} onChange={setQuery} placeholder="Search your saved items…" />
        <div className="mem-actions">
          <Link className="mem-btn" href="/memory/collections">Browse Collections ↗</Link>
          <button type="button" className="mem-btn mem-btn-primary" onClick={toggleForm}>＋ Save item</button>
        </div>
      </div>
      <Chips
        label="Filter Added Items by collection"
        options={[{ id: 'all', name: 'All recent' }, ...collections].map((c) => ({ id: c.id, name: c.name, count: c.id === 'all' ? items.length : items.filter((i) => i.collectionId === c.id).length }))}
        active={active}
        onPick={setActive}
      />
      <form className="mem-form-card" hidden={!adding} onSubmit={submit}>
        <div className="mem-form-header">
          <h3>Save to Added Items</h3>
          <button type="button" className="mem-btn mem-btn-sm" onClick={() => setAdding(false)}>Cancel</button>
        </div>
        <div className="mem-form-grid">
          <label className="mem-field">Title<input ref={titleInput} name="title" maxLength={120} required placeholder="e.g. Pricing page tear-down notes" /></label>
          <label className="mem-field">Collection
            <select name="collectionId">{collections.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          </label>
          <label className="mem-field">Source<input name="source" maxLength={50} placeholder="e.g. LinkedIn, Notion, Telegram, PDF" defaultValue="Web" /></label>
          <label className="mem-field">Link or path (optional)<input name="url" maxLength={200} placeholder="https://…" /></label>
          <label className="mem-field full">Notes / excerpt<textarea name="snippet" rows={3} maxLength={500} required placeholder="Key insight, quote, or summary to remember…" /></label>
        </div>
        <div className="mem-form-footer">
          <button type="button" className="mem-btn" onClick={() => setAdding(false)}>Cancel</button>
          <button type="submit" className="mem-btn mem-btn-primary">Save to Added Items</button>
        </div>
      </form>
      <p className="mem-notice" role="status">{notice || `${visible.length} recent saved ${visible.length === 1 ? 'item' : 'items'} in Added Items.`}</p>
      <div className="ctx-list">
        {!visible.length && (
          <div className="empty" style={{ minHeight: 180 }}><h2>No saved items found</h2><p>Capture a new link, quote, screenshot note, or file using “Save item”.</p></div>
        )}
        {visible.map((item) => {
          const col = byId.get(item.collectionId) ?? { name: 'Saved', color: 'slate', glyph: '✦' };
          return (
            <article key={item.id} className="ctx-item">
              <span className={`ctx-format-pill ctx-format-pill--${col.color}`} aria-hidden="true"><FolderGlyph glyph={col.glyph} /></span>
              <div className="ctx-body">
                <div className="ctx-title-row">
                  <strong>{item.title}</strong>
                  {item.pinned && <span className="mem-badge mem-badge--active">Pinned</span>}
                  <span className="mem-badge">{col.name}</span>
                </div>
                <p className="ctx-snippet">{item.snippet}</p>
                <div className="ctx-meta">
                  <span>{item.source}</span>
                  <span>·</span>
                  <span>{item.savedAt}</span>
                  {item.url && (<><span>·</span><span>{item.url}</span></>)}
                </div>
              </div>
              <div className="ctx-item-actions">
                <button type="button" className="mem-btn mem-btn-sm" onClick={() => persist(items.map((i) => (i.id === item.id ? { ...i, pinned: !i.pinned } : i)), item.pinned ? `Unpinned “${item.title}”.` : `Pinned “${item.title}”.`)}>
                  {item.pinned ? 'Unpin' : 'Pin'}
                </button>
                <button type="button" className="mem-btn mem-btn-sm mem-btn-ghost mem-btn-danger" aria-label={`Remove ${item.title}`} onClick={() => persist(items.filter((i) => i.id !== item.id), 'Removed item from Added Items.')}>×</button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
