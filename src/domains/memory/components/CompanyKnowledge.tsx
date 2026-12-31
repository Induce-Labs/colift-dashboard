'use client';

import { useState, type FormEvent } from 'react';
import { uid, writeJson } from '@/shared/lib/storage';
import { KNOWLEDGE_TEMPLATES } from '../constants/data';
import { getKnowledge, KEYS } from '../services/store';
import type { Knowledge, KnowledgeTemplate } from '../types';
import { Chips, formValues, SearchBox } from './parts';

const CATEGORIES = ['All', 'Company Profile', 'Product & Offer', 'ICP & Personas', 'Brand Voice', 'Competitors', 'Proof & Case Studies', 'Custom'];

export function CompanyKnowledge() {
  const [entries, setEntries] = useState(getKnowledge);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [templates, setTemplates] = useState(false);
  const [form, setForm] = useState<{ entry?: Knowledge; run: number } | null>(null);
  const [notice, setNotice] = useState('');

  const persist = (next: Knowledge[], message: string) => {
    setEntries(next);
    writeJson(KEYS.knowledge, next);
    setNotice(message);
  };

  const openForm = (entry?: Knowledge) => {
    setForm({ entry, run: Date.now() });
    setTemplates(false);
  };

  const addTemplate = (template: KnowledgeTemplate) => {
    const item = { id: 'ck-' + uid().slice(0, 8), title: template.title, category: template.category, source: 'Predefined', active: true, tags: [...template.tags], content: template.content };
    setTemplates(false);
    setCategory('All');
    persist([item, ...entries], `Added predefined block “${item.title}”.`);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const get = formValues(event.currentTarget);
    const title = get('title');
    const content = get('content');
    if (!title || !content) return;
    const item = {
      id: form?.entry?.id ?? 'ck-' + uid().slice(0, 8),
      title,
      category: get('category'),
      source: get('source'),
      active: true,
      tags: get('tags').split(',').map((tag) => tag.trim()).filter(Boolean),
      content,
    };
    const exists = entries.some((e) => e.id === item.id);
    setForm(null);
    persist(exists ? entries.map((e) => (e.id === item.id ? item : e)) : [item, ...entries], exists ? `Updated “${title}”.` : `Saved “${title}” to Company Knowledge.`);
  };

  const q = query.trim().toLowerCase();
  const visible = entries.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    return !q || [item.title, item.category, item.content, ...(item.tags || [])].join(' ').toLowerCase().includes(q);
  });

  return (
    <>
      <div className="mem-topbar">
        <SearchBox value={query} onChange={setQuery} placeholder="Search company knowledge…" />
        <div className="mem-actions">
          <button type="button" className="mem-btn" onClick={() => { if (!templates) setForm(null); setTemplates(!templates); }}>✦ Predefined templates</button>
          <button type="button" className="mem-btn mem-btn-primary" onClick={() => openForm()}>＋ Add knowledge</button>
        </div>
      </div>
      <Chips
        label="Filter knowledge by category"
        options={CATEGORIES.map((name) => ({ id: name, name, count: name === 'All' ? entries.length : entries.filter((e) => e.category === name).length }))}
        active={category}
        onPick={setCategory}
      />
      <section className="ck-templates" hidden={!templates}>
        <div className="mem-form-header">
          <h3>Add predefined knowledge block</h3>
          <button type="button" className="mem-btn mem-btn-sm" onClick={() => setTemplates(false)}>Close</button>
        </div>
        <div className="ck-template-grid">
          {KNOWLEDGE_TEMPLATES.map((template) => (
            <button key={template.title} type="button" className="ck-template-btn" onClick={() => addTemplate(template)}>
              <strong>＋ {template.title}</strong>
              <small>{template.category}</small>
            </button>
          ))}
        </div>
      </section>
      {form && (
        <form key={form.run} className="mem-form-card" onSubmit={submit}>
          <div className="mem-form-header">
            <h3>{form.entry ? 'Edit company knowledge' : 'Add company knowledge'}</h3>
            <button type="button" className="mem-btn mem-btn-sm" onClick={() => setForm(null)}>Cancel</button>
          </div>
          <div className="mem-form-grid">
            <label className="mem-field">Title<input name="title" maxLength={100} required autoFocus placeholder="e.g. Enterprise Security FAQ" defaultValue={form.entry?.title ?? ''} /></label>
            <label className="mem-field">Knowledge type
              <select name="category" defaultValue={form.entry?.category ?? 'Custom'}>{CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}</select>
            </label>
            <label className="mem-field">Origin
              <select name="source" defaultValue={form.entry?.source ?? 'Custom'}><option value="Custom">Custom</option><option value="Predefined">Predefined</option></select>
            </label>
            <label className="mem-field">Tags (comma separated)<input name="tags" maxLength={120} placeholder="e.g. positioning, outbound, pricing" defaultValue={form.entry?.tags?.join(', ') ?? ''} /></label>
            <label className="mem-field full">Knowledge content<textarea name="content" rows={4} maxLength={1200} required placeholder="Write context that Jarvis, Agents, and Memory MCP should reference…" defaultValue={form.entry?.content ?? ''} /></label>
          </div>
          <div className="mem-form-footer">
            <button type="button" className="mem-btn" onClick={() => setForm(null)}>Cancel</button>
            <button type="submit" className="mem-btn mem-btn-primary">Save knowledge</button>
          </div>
        </form>
      )}
      <p className="mem-notice" role="status">{notice || `${entries.filter((e) => e.active).length} of ${entries.length} knowledge blocks active in Memory.`}</p>
      <div className="ck-grid">
        {!visible.length && (
          <div className="empty" style={{ gridColumn: '1/-1', minHeight: 180 }}><h2>No matching knowledge</h2><p>Add custom knowledge or pick a predefined template above.</p></div>
        )}
        {visible.map((item) => (
          <article key={item.id} className={`ck-card ${item.active ? '' : 'is-muted'}`}>
            <div className="ck-card-head">
              <div>
                <div className="ck-card-badges">
                  <span className={`mem-badge ${item.source === 'Predefined' ? 'mem-badge--predefined' : 'mem-badge--custom'}`}>{item.source}</span>
                  <span className="mem-badge">{item.category}</span>
                </div>
                <h3>{item.title}</h3>
              </div>
              <div className="mem-actions">
                <button type="button" className="mem-btn mem-btn-sm" onClick={() => openForm(item)}>Edit</button>
                <button type="button" className="mem-btn mem-btn-sm mem-btn-ghost mem-btn-danger" aria-label={`Delete ${item.title}`} onClick={() => persist(entries.filter((e) => e.id !== item.id), 'Removed knowledge block.')}>×</button>
              </div>
            </div>
            <p className="ck-card-body">{item.content}</p>
            {item.tags?.length > 0 && <div className="ck-tags">{item.tags.map((tag, i) => <span key={i} className="ck-tag">#{tag}</span>)}</div>}
            <div className="ck-card-foot">
              <label className="ck-switch">
                <input
                  type="checkbox"
                  checked={item.active}
                  onChange={(event) => persist(entries.map((e) => (e.id === item.id ? { ...e, active: event.target.checked } : e)), event.target.checked ? `Activated “${item.title}” in Memory.` : `Paused “${item.title}”.`)}
                />
                <span>{item.active ? 'Active in Memory' : 'Paused'}</span>
              </label>
              <span className={`mem-badge ${item.active ? 'mem-badge--active' : 'mem-badge--muted'}`}>{item.active ? 'Indexed' : 'Excluded'}</span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
