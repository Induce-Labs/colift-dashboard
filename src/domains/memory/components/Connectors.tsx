'use client';

import { useState, type FormEvent } from 'react';
import { Dialog } from '@/shared/components/Dialog';
import { uid, writeJson } from '@/shared/lib/storage';
import { getCollections, getConnectors, KEYS } from '../services/store';
import type { Connector } from '../types';
import { ConnectorCard } from './ConnectorCard';
import { PlusIcon } from './FolderCard';
import { PageHeader } from './LibraryParts';
import { formValues, SearchBox } from './parts';

const CATEGORIES = ['All', 'Messaging', 'Knowledge & Docs', 'Social & Web', 'CRM & Files'];

export function Connectors() {
  const [connectors, setConnectors] = useState(getConnectors);
  const [collections] = useState(getCollections);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState('');

  const persist = (next: Connector[], message: string) => {
    setConnectors(next);
    writeJson(KEYS.connectors, next);
    setNotice(message);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    const name = get('name');
    const description = get('description');
    if (!name || !description) return;
    const item = { id: 'custom-' + uid().slice(0, 6), name, category: get('category'), description, connected: true, syncMode: 'Real-time', targetCollection: 'imported-folders', indexBrain: true, lastSync: 'Synced just now', itemCount: 1 };
    event.currentTarget.reset();
    setAdding(false);
    persist([item, ...connectors], `Connected custom source “${name}”.`);
  };

  const q = query.trim().toLowerCase();
  const visible = connectors.filter((c) => (category === 'All' || c.category === category) && (!q || [c.name, c.category, c.description].join(' ').toLowerCase().includes(q)));
  const connected = connectors.filter((c) => c.connected).length;

  return (
    <div className="cx-page">
      <SearchBox value={query} onChange={setQuery} placeholder="Search connectors" />
      <PageHeader title="Connectors" description="Connect your accounts and tools to coLift.">
        <button type="button" className="cx-btn" onClick={() => setAdding(true)}><PlusIcon />Custom source</button>
      </PageHeader>
      <div className="cx-toolbar">
        <div className="cx-chips" role="group" aria-label="Filter connectors">
          {CATEGORIES.map((name) => <button key={name} type="button" className="cx-chip" aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>)}
        </div>
      </div>
      <p className="cx-status" role="status">{notice || `${connected} connected · ${connectors.length - connected} ready to connect.`}</p>
      {visible.length ? (
        <div className="cx-connections">
          {visible.map((connector) => (
            <ConnectorCard
              key={connector.id}
              connector={connector}
              collections={collections}
              onChange={(change, message) => persist(connectors.map((c) => (c.id === connector.id ? { ...c, ...change } : c)), message)}
            />
          ))}
        </div>
      ) : <p className="cx-empty">No connectors match your search.</p>}

      <Dialog open={adding} title="Add custom connector / webhook" onClose={() => setAdding(false)}>
        <form onSubmit={submit}>
          <div className="mem-form-grid">
            <label className="mem-field">Source name<input name="name" maxLength={45} required placeholder="e.g. Intercom, Airtable" /></label>
            <label className="mem-field">Category
              <select name="category">{CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}</select>
            </label>
            <label className="mem-field full">What does it sync?<input name="description" maxLength={160} required placeholder="What should flow into Memory?" /></label>
          </div>
          <div className="cx-dialog-actions">
            <button type="button" className="cx-pill" onClick={() => setAdding(false)}>Cancel</button>
            <button type="submit" className="cx-btn">Add & connect</button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
