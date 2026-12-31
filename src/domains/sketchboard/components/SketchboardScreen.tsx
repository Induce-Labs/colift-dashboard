'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { WorkspacePage } from '@/core/page/WorkspacePage';
import { readJson, STORAGE_UNAVAILABLE, uid, writeJson } from '@/shared/lib/storage';
import { manifest } from '../manifest';

const KEY = 'colift-sketch-drafts';

interface Draft { id: string; kind: string; prompt: string; image: string }

const STARTERS = [
  { kind: 'Image', name: 'Product still', art: 'still', prompt: 'Create a studio product still with soft side lighting, a mint backdrop, and space for a headline.' },
  { kind: 'Video', name: 'Launch teaser', art: 'teaser', prompt: 'Storyboard a short launch teaser with a slow opening reveal, quick product close-ups, and a closing title.' },
  { kind: 'Image', name: 'Campaign visual', art: 'campaign', prompt: 'Create a bold campaign visual with layered shapes, deep violet shadows, and room for a short call to action.' },
];

export function SketchboardScreen() {
  return (
    <WorkspacePage title={manifest.title} description={manifest.description}>
      <Sketch />
    </WorkspacePage>
  );
}

function Sketch() {
  const [drafts, setDrafts] = useState(() => readJson<Draft[]>(KEY, []));
  const [prompt, setPrompt] = useState('');
  const [kind, setKind] = useState('Image');
  const [reference, setReference] = useState('');
  const [status, setStatus] = useState('Drafts are stored on this device. Media generation requires a model connection.');
  const editingId = useRef<string | undefined>(undefined);
  const uploadVersion = useRef(0);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const file = useRef<HTMLInputElement>(null);

  const load = (draft: { id?: string; kind: string; prompt: string; image?: string }) => {
    uploadVersion.current++;
    editingId.current = draft.id;
    setKind(draft.kind);
    setPrompt(draft.prompt);
    if (file.current) file.current.value = '';
    setReference(draft.image ?? '');
    textarea.current?.focus();
  };

  const attach = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const version = ++uploadVersion.current;
    const picked = input.files?.[0];
    if (!picked) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(picked.type) || picked.size > 1024 * 1024) {
      setStatus('Choose a PNG, JPEG, or WebP image up to 1 MB.');
      input.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (version !== uploadVersion.current) return;
      setReference(String(reader.result));
      setStatus('Reference attached.');
    };
    reader.onerror = () => {
      if (version === uploadVersion.current) setStatus('The reference could not be read.');
    };
    reader.readAsDataURL(picked);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = prompt.trim();
    if (!text) return;
    const draft = { id: editingId.current ?? uid(), prompt: text, kind, image: reference };
    const next = drafts.some((d) => d.id === draft.id) ? drafts.map((d) => (d.id === draft.id ? draft : d)) : [draft, ...drafts];
    editingId.current = draft.id;
    setDrafts(next);
    setStatus(writeJson(KEY, next) ? 'Draft saved on this device.' : STORAGE_UNAVAILABLE);
  };

  return (
    <section className="sketch">
      <div className="sketch-stage">
        <h2>What are you making?</h2>
        <form className="sketch-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="sketch-prompt">Creative prompt</label>
          <textarea ref={textarea} id="sketch-prompt" rows={3} maxLength={1500} placeholder="Describe an image or video…" required value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          <div className="sketch-tools">
            <fieldset>
              <legend className="sr-only">Output type</legend>
              {['Image', 'Video'].map((option) => (
                <label key={option}><input type="radio" name="kind" value={option} checked={kind === option} onChange={() => setKind(option)} /><span>{option}</span></label>
              ))}
            </fieldset>
            <label className="reference-picker">＋ Reference<input ref={file} type="file" accept="image/png,image/jpeg,image/webp" onChange={attach} /></label>
            <button className="save-draft" type="submit">Save draft ↗</button>
          </div>
          <div className="reference-preview" hidden={!reference}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Attached reference" src={reference || undefined} />
            <button type="button" onClick={() => { uploadVersion.current++; if (file.current) file.current.value = ''; setReference(''); }}>Remove reference</button>
          </div>
        </form>
        <p className="sketch-status" role="status">{status}</p>
      </div>
      <section className="sketch-starters">
        <h2>Start with a concept</h2>
        <div>
          {STARTERS.map((starter) => (
            <button key={starter.name} type="button" className={`concept ${starter.art}`} onClick={() => load(starter)}>
              <small>{starter.kind}</small><strong>{starter.name}</strong><span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>
      <section className="sketch-drafts">
        <h2>Saved drafts</h2>
        <ul>
          {!drafts.length && <li>Your saved drafts will appear here.</li>}
          {drafts.map((draft) => (
            <li key={draft.id}><button type="button" onClick={() => load(draft)}>{`${draft.kind} · ${draft.prompt}`}</button></li>
          ))}
        </ul>
      </section>
    </section>
  );
}
