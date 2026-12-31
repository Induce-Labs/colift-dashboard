'use client';

import { useRef, useState, type FormEvent } from 'react';
import { uid, writeJson } from '@/shared/lib/storage';
import { getCollections, getSavedItems, KEYS } from '../services/store';
import type { Collection, SavedItem } from '../types';
import { FolderGlyph, formValues } from './parts';

const PALETTE = [
  ['pink', '#ff96be', 'Pink'],
  ['peach', '#ffb07b', 'Peach'],
  ['blue', '#7eb7ff', 'Sky Blue'],
  ['mint', '#71e3a4', 'Mint'],
  ['lavender', '#ba8fff', 'Lavender'],
  ['slate', '#9db0c6', 'Slate'],
] as const;

export function Collections() {
  const [collections, setCollections] = useState(getCollections);
  const [items, setItems] = useState(getSavedItems);
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState('');
  const nameInput = useRef<HTMLInputElement>(null);

  const persist = (next: Collection[], message: string) => {
    setCollections(next);
    writeJson(KEYS.collections, next);
    setNotice(message);
  };

  const openForm = () => {
    setCreating(true);
    requestAnimationFrame(() => nameInput.current?.focus());
  };

  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const get = formValues(form);
    const name = get('name');
    const description = get('description');
    if (!name || !description) return;
    const sheets = get('sheets').split(',').map((s) => s.trim()).filter(Boolean);
    const created = {
      id: 'col-' + uid().slice(0, 8),
      name,
      description,
      color: get('color') || 'lavender',
      sheets: sheets.length >= 2 ? sheets.slice(0, 2) : [sheets[0] || name, 'Saved'],
      glyph: get('glyph') || '✦',
      builtin: false,
    };
    setSelected(created.id);
    form.reset();
    setCreating(false);
    persist([...collections, created], `Created collection “${name}”.`);
  };

  // Built-in formats still categorise saved items, but only user-made collections get a folder here.
  const folders = collections.filter((c) => !c.builtin);
  const current = collections.find((c) => c.id === selected);
  const count = (id: string) => items.filter((i) => i.collectionId === id).length;

  return (
    <>
      <form className="mem-form-card" hidden={!creating} onSubmit={create}>
        <div className="mem-form-header">
          <h3>Create your own collection</h3>
          <button type="button" className="mem-btn mem-btn-sm" onClick={() => setCreating(false)}>Cancel</button>
        </div>
        <div className="mem-form-grid">
          <label className="mem-field">Collection name<input ref={nameInput} name="name" maxLength={50} required placeholder="e.g. Competitor Teardowns" /></label>
          <label className="mem-field">Badge glyph (short)<input name="glyph" maxLength={4} placeholder="e.g. ★ or DOC" defaultValue="✦" /></label>
          <label className="mem-field full">Description<input name="description" maxLength={160} required placeholder="What kinds of saved items belong in this collection?" /></label>
          <label className="mem-field">Preview sheet labels (comma separated)<input name="sheets" maxLength={60} placeholder="e.g. Notes, Clips" defaultValue="Notes, Clips" /></label>
          <div className="mem-field">Folder color
            <div className="color-swatches">
              {PALETTE.map(([id, hex, label]) => (
                <label key={id} className="color-swatch-option" title={label}>
                  <input type="radio" name="color" value={id} defaultChecked={id === 'lavender'} />
                  <span className="color-swatch-dot" style={{ background: hex }} />
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="mem-form-footer">
          <button type="button" className="mem-btn" onClick={() => setCreating(false)}>Cancel</button>
          <button type="submit" className="mem-btn mem-btn-primary">Create collection</button>
        </div>
      </form>
      <p className="mem-notice" role="status">{notice}</p>
      <div className="collections-grid">
        {folders.map((col) => (
          <button key={col.id} type="button" className={`folder-card folder-card--${col.color} ${col.id === selected ? 'is-selected' : ''}`} onClick={() => setSelected(col.id === selected ? null : col.id)}>
            <div className="folder-sheets" aria-hidden="true">
              <div className="folder-sheet folder-sheet-1"><span>{col.sheets?.[0] || col.name}</span><i /><i /><i /></div>
              <div className="folder-sheet folder-sheet-2"><span>{col.sheets?.[1] || 'Saved'}</span><i /><i /><i /></div>
              <div className="folder-sheet folder-sheet-3"><span /><i /><i /></div>
            </div>
            <div className="folder-pocket">
              <span className="folder-glyph" aria-hidden="true"><FolderGlyph glyph={col.glyph} /></span>
              <div className="folder-pocket-head">
                <strong>{col.name}</strong>
                <span className="folder-count">{count(col.id)}</span>
              </div>
              <p>{col.description}</p>
            </div>
          </button>
        ))}
        <button type="button" className="folder-create-card" onClick={openForm}>
          <span className="folder-create-icon" aria-hidden="true">＋</span>
          <strong>Create collection</strong>
          <span>Add a custom collection folder for your campaigns, research, or assets.</span>
        </button>
      </div>
      <section className="collection-detail" hidden={!current}>
        {current && (
          <Detail
            key={`${current.id}-${items.length}`}
            col={current}
            items={items.filter((i) => i.collectionId === current.id)}
            onAdd={(item) => {
              const next = [item, ...items];
              setItems(next);
              writeJson(KEYS.contexto, next);
              setNotice(`Added “${item.title}” to ${current.name}.`);
            }}
            onDelete={() => {
              setSelected(null);
              persist(collections.filter((c) => c.id !== current.id), `Deleted collection “${current.name}”.`);
            }}
            onClose={() => setSelected(null)}
          />
        )}
      </section>
    </>
  );
}

function Detail({ col, items, onAdd, onDelete, onClose }: { col: Collection; items: SavedItem[]; onAdd: (item: SavedItem) => void; onDelete: () => void; onClose: () => void }) {
  const [adding, setAdding] = useState(false);
  const titleInput = useRef<HTMLInputElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    const title = get('title');
    const snippet = get('snippet');
    if (!title || !snippet) return;
    onAdd({ id: 'ctx-' + uid().slice(0, 8), title, collectionId: col.id, source: get('source') || col.name, url: '', snippet, savedAt: 'Just now', pinned: false });
  };

  return (
    <>
      <div className="collection-detail-head">
        <div>
          <h3>{col.name}</h3>
          <p>{col.description}</p>
        </div>
        <div className="mem-actions">
          <button type="button" className="mem-btn mem-btn-sm mem-btn-primary" onClick={() => { setAdding(!adding); if (!adding) requestAnimationFrame(() => titleInput.current?.focus()); }}>＋ Add item</button>
          {!col.builtin && <button type="button" className="mem-btn mem-btn-sm mem-btn-danger" onClick={onDelete}>Delete collection</button>}
          <button type="button" className="mem-btn mem-btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
      <form className="mem-form-card" hidden={!adding} style={{ marginBottom: 14 }} onSubmit={submit}>
        <div className="mem-form-grid">
          <label className="mem-field">Title<input ref={titleInput} name="title" maxLength={100} required placeholder="Saved item title" /></label>
          <label className="mem-field">Source<input name="source" maxLength={40} defaultValue={col.sheets?.[0] || 'Saved'} /></label>
          <label className="mem-field full">Notes / excerpt<input name="snippet" maxLength={300} required placeholder="Short summary or quote…" /></label>
        </div>
        <div className="mem-form-footer">
          <button type="button" className="mem-btn mem-btn-sm" onClick={() => setAdding(false)}>Cancel</button>
          <button type="submit" className="mem-btn mem-btn-sm mem-btn-primary">Save into {col.name}</button>
        </div>
      </form>
      <div className="ctx-list">
        {items.map((item) => (
          <article key={item.id} className="ctx-item">
            <span className={`ctx-format-pill ctx-format-pill--${col.color}`} aria-hidden="true"><FolderGlyph glyph={col.glyph} /></span>
            <div className="ctx-body">
              <div className="ctx-title-row"><strong>{item.title}</strong></div>
              <p className="ctx-snippet">{item.snippet}</p>
              <div className="ctx-meta"><span>{item.source}</span><span>·</span><span>{item.savedAt}</span></div>
            </div>
          </article>
        ))}
        {!items.length && <p className="mem-notice" style={{ margin: '6px 0' }}>No items inside {col.name} yet. Click “＋ Add item” to save one.</p>}
      </div>
    </>
  );
}
