'use client';

import { useState } from 'react';
import { WorkspacePage } from '@/core/page/WorkspacePage';
import { readJson, STORAGE_UNAVAILABLE, writeJson } from '@/shared/lib/storage';
import { starter } from '../constants/starter';
import { manifest } from '../manifest';

const KEY = 'colift-code-draft';
const STEPS = ['Plan page sections', 'Write hero and benefits', 'Review desktop preview', 'Review mobile preview'];
const PREVIEW_HEAD = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">';

export function CodeScreen() {
  return (
    <WorkspacePage title={manifest.title} description={manifest.description}>
      <Workbench />
    </WorkspacePage>
  );
}

function Workbench() {
  const [draft] = useState(() => readJson(KEY, { source: starter, checks: [] as string[] }));
  const [source, setSource] = useState(draft.source);
  const [checks, setChecks] = useState<string[]>(draft.checks);
  const [visual, setVisual] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [notice, setNotice] = useState('Example draft · Edits are stored locally when saved.');

  const save = () => {
    const ordered = STEPS.map((_, i) => String(i)).filter((i) => checks.includes(i));
    setNotice(writeJson(KEY, { source, checks: ordered }) ? 'Draft and checklist saved on this device.' : STORAGE_UNAVAILABLE);
  };

  return (
    <section className="flow-surface code-workbench">
      <header className="flow-toolbar">
        <div><h2>Landing page draft</h2><small>landing-page.html</small></div>
        <div className="code-switch" aria-label="Editor view">
          <button aria-pressed={!visual} onClick={() => setVisual(false)}>Code</button>
          <button aria-pressed={visual} onClick={() => setVisual(true)}>Visual</button>
        </div>
      </header>
      <div className="editor-panel" hidden={visual}>
        <label htmlFor="landing-source">HTML / CSS</label>
        <textarea id="landing-source" spellCheck={false} wrap="off" rows={17} value={source} onChange={(e) => setSource(e.target.value)} />
      </div>
      <div className={`visual-panel ${mobile ? 'mobile-preview' : ''}`} hidden={!visual}>
        <div className="preview-controls" aria-label="Preview width">
          <button aria-pressed={!mobile} onClick={() => setMobile(false)}>Desktop</button>
          <button aria-pressed={mobile} onClick={() => setMobile(true)}>Mobile</button>
        </div>
        <iframe title="Landing page draft preview" sandbox="" srcDoc={visual ? PREVIEW_HEAD + source : undefined} />
      </div>
      <div className="flow-toolbar code-actions">
        <p className="flow-notice" role="status">{notice}</p>
        <button className="flow-primary" onClick={save}>Save draft</button>
      </div>
      <section className="build-checklist">
        <h3>Build checklist</h3>
        {STEPS.map((step, i) => (
          <label key={step}>
            <input type="checkbox" value={i} checked={checks.includes(String(i))} onChange={(e) => setChecks(e.target.checked ? [...checks, String(i)] : checks.filter((c) => c !== String(i)))} /> {step}
          </label>
        ))}
      </section>
    </section>
  );
}
