'use client';

import { useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { WorkspacePage } from '@/core/page/WorkspacePage';
import { readJson, STORAGE_UNAVAILABLE, uid, writeJson } from '@/shared/lib/storage';
import { manifest } from '../manifest';

const KEY = 'colift-roadmap';
const STATES = ['Planning', 'Building', 'Live', 'Concluded'];

interface Entry { id: string; title: string; track: string; start: string; end: string; status: string }

const isoDate = (date: Date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

function samples(today: Date): Entry[] {
  const day = (n: number) => isoDate(new Date(today.getFullYear(), today.getMonth(), n));
  return ([
    ['Homepage headline', 'Website', 2, 8, 'Concluded'],
    ['Launch email sequence', 'Outbound', 5, 13, 'Live'],
    ['Product demo placement', 'Website', 10, 19, 'Building'],
    ['Landing page proof points', 'Website', 15, 24, 'Planning'],
    ['Search intent refresh', 'SEO', 20, 28, 'Planning'],
  ] as const).map(([title, track, start, end, status], index) => ({ id: 'sample-' + index, title, track, status, start: day(start), end: day(end) }));
}

export function CalendarScreen() {
  return (
    <WorkspacePage title={manifest.title} description={manifest.description}>
      <Roadmap />
    </WorkspacePage>
  );
}

function Roadmap() {
  const [today] = useState(() => new Date());
  const thisMonth = () => new Date(today.getFullYear(), today.getMonth(), 1);
  const [month, setMonth] = useState(thisMonth);
  const [entries, setEntries] = useState(() => readJson(KEY, samples(today)));
  const [filter, setFilter] = useState('');
  /** null: closed; {} : new entry. */
  const [editing, setEditing] = useState<{ entry?: Entry; run: number } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  const year = month.getFullYear();
  const index = month.getMonth();
  const days = new Date(year, index + 1, 0).getDate();
  const first = isoDate(month);
  const last = isoDate(new Date(year, index, days));
  const visible = entries.filter((e) => e.start <= last && e.end >= first && (!filter || e.status === filter));

  const show = (next: Date) => { setMonth(next); setNotice(null); };
  const edit = (entry?: Entry) => setEditing({ entry, run: Date.now() });

  const save = (entry: Entry) => {
    const next = entries.some((e) => e.id === entry.id) ? entries.map((e) => (e.id === entry.id ? entry : e)) : [...entries, entry];
    const [y, m] = entry.start.split('-').map(Number);
    setEntries(next);
    setMonth(new Date(y!, m! - 1, 1));
    setFilter('');
    setEditing(null);
    setNotice(writeJson(KEY, next) ? 'Schedule saved on this device.' : STORAGE_UNAVAILABLE);
  };

  return (
    <section className="flow-surface roadmap">
      <header className="flow-toolbar"><h2>Growth roadmap</h2><button className="flow-primary" onClick={() => edit()}>＋ Schedule work</button></header>
      <div className="roadmap-controls">
        <div className="month-controls">
          <button aria-label="Previous month" onClick={() => show(new Date(year, index - 1, 1))}>‹</button>
          <strong>{month.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</strong>
          <button aria-label="Next month" onClick={() => show(new Date(year, index + 1, 1))}>›</button>
        </div>
        <button onClick={() => { show(thisMonth()); requestAnimationFrame(() => grid.current?.querySelector('.roadmap-today')?.scrollIntoView({ block: 'nearest', inline: 'center' })); }}>Today</button>
        <label className="status-filter">
          <span className="sr-only">Filter by status</span>
          <select value={filter} onChange={(e) => { setFilter(e.target.value); setNotice(null); }}>
            <option value="">All statuses</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      <div className="roadmap-key">{STATES.map((s, i) => <span key={s}><i className={`phase-${i}`} />{s}</span>)}</div>
      <div className="roadmap-scroll" tabIndex={0} aria-label="Scrollable monthly roadmap">
        <div ref={grid} className="roadmap-grid" style={{ '--days': days } as CSSProperties}>
          <div className="roadmap-track day-heading">Track</div>
          {Array.from({ length: days }, (_, offset) => {
            const day = new Date(year, index, offset + 1);
            return (
              <div key={offset} className={`roadmap-day ${isoDate(day) === isoDate(today) ? 'roadmap-today' : ''}`}>
                <small>{day.toLocaleDateString('en', { weekday: 'short' }).slice(0, 1)}</small>{offset + 1}
              </div>
            );
          })}
          {visible.map((entry) => (
            <div key={entry.id} className="roadmap-row">
              <span className="roadmap-track">{entry.track}</span>
              <button
                type="button"
                className={`roadmap-bar phase-${STATES.indexOf(entry.status)}`}
                style={{ gridColumn: `${entry.start <= first ? 2 : Number(entry.start.slice(-2)) + 1} / ${entry.end >= last ? days + 2 : Number(entry.end.slice(-2)) + 2}` }}
                title={[entry.title, entry.status, `${entry.start} to ${entry.end}`].join(' · ')}
                onClick={() => edit(entry)}
              >
                {entry.title}
              </button>
            </div>
          ))}
          {!visible.length && <p className="roadmap-empty">No scheduled work for this view.</p>}
        </div>
      </div>
      <p className="flow-notice" role="status">{notice ?? `${visible.length} scheduled · Select a bar to edit it.`}</p>
      {editing && <ScheduleForm key={editing.run} entry={editing.entry} defaultDate={first} onSave={save} onCancel={() => setEditing(null)} />}
    </section>
  );
}

function ScheduleForm({ entry, defaultDate, onSave, onCancel }: { entry?: Entry; defaultDate: string; onSave: (entry: Entry) => void; onCancel: () => void }) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (name: string) => String(data.get(name) ?? '');
    const title = get('title').trim();
    const track = get('track').trim();
    if (!title || !track) return;
    if (get('end') < get('start')) {
      const end = form.elements.namedItem('end') as HTMLInputElement;
      end.setCustomValidity('End must be on or after the start date.');
      end.reportValidity();
      return;
    }
    onSave({ id: entry?.id ?? uid(), title, track, start: get('start'), end: get('end'), status: get('status') });
  };

  return (
    <form
      className="roadmap-form"
      onSubmit={submit}
      onInput={(e) => (e.currentTarget.elements.namedItem('end') as HTMLInputElement).setCustomValidity('')}
    >
      <h3>{entry ? 'Edit scheduled work' : 'Schedule work'}</h3>
      <label>Title<input name="title" maxLength={90} required autoFocus defaultValue={entry?.title ?? ''} /></label>
      <label>Track<input name="track" maxLength={35} required defaultValue={entry?.track ?? ''} /></label>
      <label>Start<input name="start" type="date" required defaultValue={entry?.start ?? defaultDate} /></label>
      <label>End<input name="end" type="date" required defaultValue={entry?.end ?? defaultDate} /></label>
      <label>Status<select name="status" defaultValue={entry?.status ?? 'Planning'}>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
      <div><button className="flow-primary">Save schedule</button> <button type="button" onClick={onCancel}>Cancel</button></div>
    </form>
  );
}
