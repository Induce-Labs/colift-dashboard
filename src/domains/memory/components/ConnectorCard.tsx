import { useState } from 'react';
import { SAMPLE_DRIVE_FILES } from '../constants/data';
import type { Collection, Connector } from '../types';
import { ConnectorLogo } from './ConnectorLogo';
import { ConfirmDialog } from './LibraryParts';
import { NotionPicker } from './NotionPicker';

interface Props {
  connector: Connector;
  collections: Collection[];
  onChange: (change: Partial<Connector>, message: string) => void;
}

const CONNECTED_TEXT: Record<string, string> = {
  'google-drive': 'Your Google Drive account is connected.',
  notion: 'Your Notion workspace is connected.',
  telegram: 'Send messages to your coLift bot, then save each one or add it to a Collection in Telegram.',
};
const AVAILABLE_TEXT: Record<string, string> = {
  'google-drive': 'Authorize your account to start connecting Google Drive.',
  notion: 'Connect Notion to import pages and databases.',
  telegram: 'Send texts, links, photos and files to the coLift bot. Nothing is saved until you tap a button for that message.',
};

export function ConnectorCard({ connector, collections, onChange }: Props) {
  const { id, name, connected } = connector;
  const [linking, setLinking] = useState(false);
  const [settings, setSettings] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const connect = () => {
    setLinking(false);
    onChange({ connected: true, lastSync: 'Synced just now', itemCount: connector.itemCount || 5 }, `Connected ${name} to coLift Memory.`);
  };
  const disconnect = () => {
    setLeaving(false);
    setSettings(false);
    onChange({ connected: false, lastSync: 'Not connected' }, `${name} disconnected. Your imported content was kept.`);
  };

  return (
    <section className="cx-connection" aria-label={name}>
      <div className="cx-connection-head">
        <h2><ConnectorLogo id={id} />{name}</h2>
        <span className="cx-tag">{connected ? 'Connected' : linking ? 'Waiting for Telegram…' : 'Not connected'}</span>
      </div>
      <p>{(connected ? CONNECTED_TEXT : AVAILABLE_TEXT)[id] ?? connector.description}</p>
      {!connected && !linking && <button type="button" className="cx-btn" onClick={id === 'telegram' ? () => setLinking(true) : connect}>Connect {name}</button>}
      {!connected && linking && <TelegramSteps onDone={connect} />}
      {connected && id === 'google-drive' && <DriveImport />}
      {connected && id === 'notion' && <NotionPicker />}
      {connected && (
        <>
          <p>{connector.lastSync} · {connector.itemCount} items</p>
          <div className="cx-connection-foot">
            <button type="button" className="cx-pill" onClick={() => onChange({ lastSync: 'Synced just now', itemCount: connector.itemCount + 1 }, `Synced latest items from ${name}.`)}>Sync now</button>
            <button type="button" className="cx-pill" aria-expanded={settings} onClick={() => setSettings(!settings)}>{settings ? 'Done' : 'Configure'}</button>
            <button type="button" className="cx-pill cx-pill--danger" onClick={() => setLeaving(true)}>Disconnect {name}</button>
          </div>
        </>
      )}
      {connected && settings && (
        <div className="cx-settings">
          <label className="mem-field">Sync cadence
            <select value={connector.syncMode} onChange={(e) => onChange({ syncMode: e.target.value }, `Updated ${name} sync cadence to ${e.target.value}.`)}>
              {['Real-time', 'Hourly', 'Daily', 'Manual'].map((mode) => <option key={mode}>{mode}</option>)}
            </select>
          </label>
          <label className="mem-field">Destination collection
            <select value={connector.targetCollection} onChange={(e) => onChange({ targetCollection: e.target.value }, `Updated ${name} destination collection.`)}>
              {collections.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="ck-switch">
            <input type="checkbox" checked={connector.indexBrain} onChange={(e) => onChange({ indexBrain: e.target.checked }, `Updated ${name} Brain indexing.`)} />
            <span>Auto-link synced items into Brain mind map</span>
          </label>
        </div>
      )}
      <ConfirmDialog open={leaving} title={`Disconnect ${name}?`} action="Disconnect" onCancel={() => setLeaving(false)} onConfirm={disconnect}>
        {id === 'telegram' ? 'Items you already saved stay in coLift; messages you haven’t saved are deleted.' : 'Your imported content will be kept.'}
      </ConfirmDialog>
    </section>
  );
}

// shortcut: a sample code and a button to finish, until a real Telegram bot confirms the link itself.
function TelegramSteps({ onDone }: { onDone: () => void }) {
  const [copied, setCopied] = useState('');
  const command = '/start sample-code';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied('Copied');
    } catch {
      setCopied('Couldn’t copy. Select the message instead.');
    }
  };
  return (
    <div className="cx-steps-box">
      <strong>Connect in the Telegram app</strong>
      <ol>
        <li>Open Telegram on your phone or computer.</li>
        <li>Search for your coLift bot and open the chat.</li>
        <li>Send this message:</li>
      </ol>
      <code>{command}</code>
      <div>
        <button type="button" className="cx-pill" onClick={() => void copy()}>{copied || 'Copy message'}</button>
        <button type="button" className="cx-pill" onClick={onDone}>I’ve sent it</button>
        <span>Works once, for 15 minutes.</span>
      </div>
    </div>
  );
}

// shortcut: lists sample files and imports nothing, until Google Drive is really connected.
function DriveImport() {
  const [browsing, setBrowsing] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const remove = (file: string) => setSelected(selected.filter((name) => name !== file));
  return (
    <div className="cx-import">
      <h3>Import from Google Drive</h3>
      <p>Choose files or folders to save in coLift. Files can be up to 25 MB.</p>
      <button type="button" className="cx-btn" aria-expanded={browsing} onClick={() => { setBrowsing(!browsing); setMessage(''); }}>Choose Drive files</button>
      {browsing && (
        <div className="cx-picks">
          {SAMPLE_DRIVE_FILES.map((file) => (
            <label key={file}><input type="checkbox" checked={selected.includes(file)} onChange={(e) => (e.target.checked ? setSelected([...selected, file]) : remove(file))} /><span>{file}</span></label>
          ))}
        </div>
      )}
      {selected.length > 0 && (
        <>
          <ul className="cx-picks">
            {selected.map((file) => <li key={file}><span>{file}</span><button type="button" aria-label={`Remove ${file}`} onClick={() => remove(file)}>×</button></li>)}
          </ul>
          <button type="button" className="cx-btn" onClick={() => { setSelected([]); setBrowsing(false); setMessage('Importing isn’t connected yet, so nothing was saved.'); }}>Import selected ({selected.length})</button>
        </>
      )}
      <p role="status">{message}</p>
    </div>
  );
}
