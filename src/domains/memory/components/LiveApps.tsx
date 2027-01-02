'use client';

import { useState, type FormEvent } from 'react';
import type { ContexoGrant } from '@/integrations/contexo/client';
import { PageHeader } from './LibraryParts';
import { GUIDES } from './MemoryMcp';
import { Gate } from './Gate';
import { useLibrary } from './useLibrary';

const appName = (clientId: string) => (/chatgpt|openai/i.test(clientId) ? 'ChatGPT' : /claude|anthropic/i.test(clientId) ? 'Claude' : clientId);

/** The MCP server's address, and what each connected AI app may read. */
export function LiveApps({ mcpUrl }: { mcpUrl: string }) {
  const { library, signedOut, notice, change } = useLibrary();
  const [copied, setCopied] = useState('');
  const copy = () => navigator.clipboard.writeText(mcpUrl).then(() => setCopied('Server URL copied.'), () => setCopied('Select the address to copy it.'));

  const save = (grant: ContexoGrant) => (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const collectionIds = data.get('scope') === 'all' ? null : data.getAll('collection').map(String);
    if (collectionIds?.length === 0) return;
    void change('apps', 'POST', { clientId: grant.client_id, collectionIds }, `Updated what ${appName(grant.client_id)} can read.`);
  };

  return (
    <Gate ready={Boolean(library)} signedOut={signedOut} notice={notice}>
      <div className="cx-page">
        <PageHeader title="Memory MCP" description="Connect ChatGPT or Claude to read your saved coLift Collections." />
        <section className="cx-server" aria-label="MCP server">
          <h2>Server URL</h2>
          <div>
            <code>{mcpUrl}</code>
            <button type="button" onClick={() => void copy()}>Copy URL</button>
          </div>
          <p role="status">{copied}</p>
        </section>
        <section className="cx-connection" aria-label="Connected apps">
          <h2>Connected apps</h2>
          <p className="cx-status" role="status">{notice}</p>
          {!library?.grants.length && <p>No AI app is connected yet.</p>}
          {library?.grants.map((grant) => (
            <form key={`${grant.client_id}:${grant.all_spaces}:${grant.space_ids?.join()}:${grant.revoked_at}`} onSubmit={save(grant)}>
              <h3>{appName(grant.client_id)}{grant.revoked_at && ' (disconnected)'}</h3>
              {!grant.revoked_at && (
                <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                  <label><input type="radio" name="scope" value="all" defaultChecked={grant.all_spaces} /> All Collections, including new ones</label>
                  <label><input type="radio" name="scope" value="some" defaultChecked={!grant.all_spaces} /> Only the ones ticked</label>
                  {library.collections.map((c) => <label key={c.id}><input type="checkbox" name="collection" value={c.id} defaultChecked={grant.space_ids?.includes(c.id)} /> {c.name}</label>)}
                  <div className="cx-dialog-actions">
                    <button type="submit" className="cx-btn">Save access</button>
                    <button type="button" className="cx-pill" onClick={() => void change('apps', 'POST', { clientId: grant.client_id, revoke: true }, `Disconnected ${appName(grant.client_id)}.`)}>Disconnect</button>
                  </div>
                </div>
              )}
            </form>
          ))}
        </section>
        <div className="cx-guides">
          {GUIDES.map(({ name, steps, help }) => (
            <section key={name} className="cx-connection">
              <h2>{name}</h2>
              <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <div className="cx-guide-foot"><a href={help} target="_blank" rel="noreferrer">Official guide ↗</a></div>
            </section>
          ))}
        </div>
      </div>
    </Gate>
  );
}
