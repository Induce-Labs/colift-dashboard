'use client';

import { useRef, useState, type FormEvent } from 'react';
import { uid, writeJson } from '@/shared/lib/storage';
import { CONNECTOR_SVGS } from '../constants/data';
import { getCollections, getConnectors, KEYS } from '../services/store';
import type { Connector } from '../types';
import { Chips, formValues, SearchBox } from './parts';

const CATEGORIES = ['All', 'Messaging', 'Knowledge & Docs', 'Social & Web', 'CRM & Files'];

export function Connectors() {
  const [connectors, setConnectors] = useState(getConnectors);
  const [collections] = useState(getCollections);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState('');
  const nameInput = useRef<HTMLInputElement>(null);

  const persist = (next: Connector[], message: string) => {
    setConnectors(next);
    writeJson(KEYS.connectors, next);
    setNotice(message);
  };
  const patch = (id: string, change: Partial<Connector>, message: string) => persist(connectors.map((c) => (c.id === id ? { ...c, ...change } : c)), message);

  const toggleForm = () => {
    setAdding(!adding);
    if (!adding) requestAnimationFrame(() => nameInput.current?.focus());
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const get = formValues(form);
    const name = get('name');
    const description = get('description');
    if (!name || !description) return;
    const item = { id: 'custom-' + uid().slice(0, 6), name, category: get('category'), description, connected: true, syncMode: 'Real-time', targetCollection: 'imported-folders', indexBrain: true, lastSync: 'Synced just now', itemCount: 1 };
    form.reset();
    setAdding(false);
    persist([item, ...connectors], `Connected custom source “${name}”.`);
  };

  const q = query.trim().toLowerCase();
  const visible = connectors.filter((c) => (category === 'All' || c.category === category) && (!q || [c.name, c.category, c.description].join(' ').toLowerCase().includes(q)));
  const connected = connectors.filter((c) => c.connected).length;

  return (
    <>
      <div className="mem-topbar">
        <SearchBox value={query} onChange={setQuery} placeholder="Search connectors (Telegram, Google Drive, Notion…)" />
        <div className="mem-actions">
          <button type="button" className="mem-btn mem-btn-primary" onClick={toggleForm}>＋ Custom source</button>
        </div>
      </div>
      <Chips
        label="Filter connectors"
        options={CATEGORIES.map((name) => ({ id: name, name, count: name === 'All' ? connectors.length : connectors.filter((c) => c.category === name).length }))}
        active={category}
        onPick={setCategory}
      />
      <form className="mem-form-card" hidden={!adding} onSubmit={submit}>
        <div className="mem-form-header">
          <h3>Add custom connector / webhook</h3>
          <button type="button" className="mem-btn mem-btn-sm" onClick={() => setAdding(false)}>Cancel</button>
        </div>
        <div className="mem-form-grid">
          <label className="mem-field">Source name<input ref={nameInput} name="name" maxLength={45} required placeholder="e.g. Intercom, Substack RSS, Airtable" /></label>
          <label className="mem-field">Category
            <select name="category">{CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}</select>
          </label>
          <label className="mem-field full">What does it sync?<input name="description" maxLength={160} required placeholder="Describe what knowledge or items flow into Memory." /></label>
        </div>
        <div className="mem-form-footer">
          <button type="button" className="mem-btn" onClick={() => setAdding(false)}>Cancel</button>
          <button type="submit" className="mem-btn mem-btn-primary">Add & connect</button>
        </div>
      </form>
      <p className="mem-notice" role="status">{notice || `${connected} connected · ${connectors.length - connected} ready to connect into Memory.`}</p>
      <div className="connectors-grid">
        {visible.map((conn) => {
          const open = expanded === conn.id;
          return (
            <article key={conn.id} className="connector-card">
              <div className="connector-top">
                <div className="connector-identity">
                  <span className="connector-logo">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CONNECTOR_SVGS[conn.id] ?? CONNECTOR_SVGS.custom! }} />
                  </span>
                  <div>
                    <strong>{conn.name}</strong>
                    <small>{conn.category}</small>
                  </div>
                </div>
                <span className="status-pill">
                  <span className={`status-dot ${conn.connected ? 'status-dot--green' : 'status-dot--dark'}`} style={conn.connected ? undefined : { opacity: 0.25 }} aria-hidden="true" />
                  {conn.connected ? 'Connected' : 'Available'}
                </span>
              </div>
              <p className="connector-desc">{conn.description}</p>
              <div className="connector-foot">
                <span className="connector-sync-info">{conn.lastSync}{conn.connected ? ` · ${conn.itemCount} items` : ''}</span>
                <div className="mem-actions">
                  {conn.connected && (
                    <button type="button" className="mem-btn mem-btn-sm" onClick={() => patch(conn.id, { lastSync: 'Synced just now', itemCount: conn.itemCount + 1 }, `Synced latest items from ${conn.name}.`)}>Sync now</button>
                  )}
                  <button type="button" className="mem-btn mem-btn-sm" onClick={() => setExpanded(open ? null : conn.id)}>{open ? 'Done' : 'Configure'}</button>
                  <button
                    type="button"
                    className={`mem-btn mem-btn-sm ${conn.connected ? '' : 'mem-btn-primary'}`}
                    onClick={() => patch(
                      conn.id,
                      { connected: !conn.connected, lastSync: conn.connected ? 'Not connected' : 'Synced just now', itemCount: !conn.connected && conn.itemCount === 0 ? 5 : conn.itemCount },
                      conn.connected ? `Disconnected ${conn.name}.` : `Connected ${conn.name} to coLift Memory.`,
                    )}
                  >
                    {conn.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>
              {open && (
                <div className="connector-config">
                  <div className="connector-config-row">
                    <label className="mem-field">Sync cadence
                      <select value={conn.syncMode} onChange={(e) => patch(conn.id, { syncMode: e.target.value }, `Updated ${conn.name} sync cadence to ${e.target.value}.`)}>
                        {['Real-time', 'Hourly', 'Daily', 'Manual'].map((mode) => <option key={mode} value={mode}>{mode}</option>)}
                      </select>
                    </label>
                    <label className="mem-field">Destination collection
                      <select value={conn.targetCollection} onChange={(e) => patch(conn.id, { targetCollection: e.target.value }, `Updated ${conn.name} destination collection.`)}>
                        {collections.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </label>
                  </div>
                  <label className="ck-switch">
                    <input type="checkbox" checked={conn.indexBrain} onChange={(e) => patch(conn.id, { indexBrain: e.target.checked }, `Updated ${conn.name} Brain indexing.`)} />
                    <span>Auto-link synced items into Brain mind map</span>
                  </label>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
