import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { formatLabel, groupOf, isFolder, itemTone, plural, providerOf, typeOf } from '../services/formats';
import type { Collection, LibraryView, SavedItem } from '../types';
import { FolderCard, PlusIcon } from './FolderCard';

interface ListProps {
  items: SavedItem[];
  view: LibraryView;
  /** The user's own collections, offered by "Add to Collection". */
  collections: Collection[];
  /** Set inside a collection, which adds "Remove from Collection". */
  inCollection?: boolean;
  /** Set when items live in Contexo: only the actions it supports are offered. */
  live?: { addTo: (item: SavedItem, collectionId: string) => void; remove?: (item: SavedItem) => void };
  onOpen: (item: SavedItem) => void;
  onPin: (item: SavedItem) => void;
  onDelete: (item: SavedItem) => void;
}

/** Saved items as cards or as rows, pinned ones first. */
export function ItemList({ items, view, onOpen, ...menu }: ListProps) {
  const View = view === 'folder' ? ItemCard : ItemRow;
  return (
    <ul className={view === 'folder' ? 'cx-grid cx-cards' : 'cx-rows'}>
      {[...items].sort((a, b) => Number(b.pinned) - Number(a.pinned)).map((item) => <View key={item.id} item={item} onOpen={() => onOpen(item)} menu={<ItemMenu item={item} {...menu} />} />)}
    </ul>
  );
}

// shortcut: Rename, Add to Collection and Remove from Collection only show their UI, until the library is connected to Contexo.
function ItemMenu({ item, collections, inCollection, live, onPin, onDelete }: Pick<ListProps, 'collections' | 'inCollection' | 'live' | 'onPin' | 'onDelete'> & { item: SavedItem }) {
  const id = useId();
  const menu = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'actions' | 'rename' | 'collections'>('actions');
  const close = () => menu.current?.hidePopover();
  return (
    <>
      <button type="button" className="cx-dots" popoverTarget={id} aria-label={`Actions for ${item.title}`}><i /><i /><i /></button>
      <div ref={menu} id={id} popover="auto" className="cx-menu" onToggle={(event) => event.newState === 'closed' && setMode('actions')}>
        {mode === 'rename' ? (
          <form onSubmit={(event) => { event.preventDefault(); close(); }}>
            <input aria-label="Name" defaultValue={item.title} maxLength={500} autoFocus />
            <div><button type="submit">Save</button><button type="button" onClick={() => setMode('actions')}>Cancel</button></div>
          </form>
        ) : mode === 'collections' ? (
          <>
            <p className="cx-menu-title">Choose Collections</p>
            {collections.map((c) => <button key={c.id} type="button" className="cx-pick" onClick={() => { close(); live?.addTo(item, c.id); }}><i><PlusIcon /></i><span>{c.name}</span></button>)}
            {!collections.length && <p>No Collections yet. <Link href="/memory/collections">Create a collection</Link> first.</p>}
          </>
        ) : (
          <>
            {!live && <button type="button" onClick={() => { close(); onPin(item); }}>{item.pinned ? 'Unpin' : 'Pin'}</button>}
            {!live && !isFolder(item) && <button type="button" onClick={() => setMode('rename')}>Rename</button>}
            {!live && ['images-screenshots', 'other-formats'].includes(typeOf(item)) && <button type="button" onClick={close}>Download</button>}
            <button type="button" onClick={() => setMode('collections')}>Add to Collection</button>
            {inCollection && <button type="button" onClick={() => { close(); live?.remove?.(item); }}>Remove from Collection</button>}
            <button type="button" onClick={() => { close(); onDelete(item); }}>Delete</button>
          </>
        )}
      </div>
    </>
  );
}

interface ItemProps { item: SavedItem; onOpen: () => void; menu: React.ReactNode }

function ItemRow({ item, onOpen, menu }: ItemProps) {
  const contents = isFolder(item) ? plural(item.files?.length ?? 0, 'item') : item.snippet;
  return (
    <li className="cx-row-item" onContextMenu={openMenu}>
      <button type="button" className="cx-row" onClick={onOpen}>
        <Thumb item={item} />
        <span className="cx-row-body">
          <span className="cx-row-title">
            <strong>{item.title}</strong>
            <span className="cx-tag">{formatLabel(item)}</span>
            {item.pinned && <span className="cx-tag">Pinned</span>}
          </span>
          <span className="cx-row-detail">{[item.source, item.savedAt, contents].filter(Boolean).join(' · ')}</span>
        </span>
        <span className="cx-row-open">Open</span>
      </button>
      {menu}
    </li>
  );
}

/** An imported folder is a folder, anything else a card over two fanned colour sheets. */
function ItemCard({ item, onOpen, menu }: ItemProps) {
  if (isFolder(item)) {
    return (
      <li className="cx-folder-cell" onContextMenu={openMenu}>
        <button type="button" className="cx-folder-open" onClick={onOpen}>
          <FolderCard tone={itemTone(item)} name={item.title} source={providerOf(item)} note={plural(item.files?.length ?? 0, 'item') + (item.pinned ? ' · Pinned' : '')} arrow={false} />
        </button>
        {menu}
      </li>
    );
  }
  return (
    <li className={`cx-stack cx-stack--${itemTone(item)}`} onContextMenu={openMenu}>
      <div className="cx-stack-front">
        <button type="button" onClick={onOpen}>
          <span className="cx-stack-preview"><Preview item={item} /></span>
          <strong>{item.title}</strong>
          <small>{formatLabel(item)} · {item.pinned && 'Pinned · '}{item.savedAt}</small>
        </button>
        {menu}
      </div>
    </li>
  );
}

/** Right-clicking an item opens the same menu as its dots. */
function openMenu(event: React.MouseEvent<HTMLElement>) {
  if ((event.target as HTMLElement).closest('.cx-menu')) return;
  event.preventDefault();
  event.currentTarget.querySelector<HTMLButtonElement>('.cx-dots')?.click();
}

function Preview({ item }: { item: SavedItem }) {
  const type = typeOf(item);
  if (type === 'links') return <SiteLogo site={groupOf(item)} />;
  if (type === 'images-screenshots') return <ImageIcon />;
  if (type === 'other-formats') return <span className={`cx-file cx-file--${groupOf(item)}`} aria-hidden="true"><span><FileMark item={item} /></span></span>;
  return <span className="cx-stack-text">{item.snippet}</span>;
}

function Thumb({ item }: { item: SavedItem }) {
  const type = typeOf(item);
  if (type === 'other-formats') return <span className={`cx-thumb cx-file cx-file--${groupOf(item)}`} aria-hidden="true"><FileMark item={item} /></span>;
  return (
    <span className={`cx-thumb cx-thumb--${itemTone(item)}`} aria-hidden="true">
      {isFolder(item) ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /></svg>
        : type === 'links' ? <SiteLogo site={groupOf(item)} />
          : type === 'images-screenshots' ? <ImageIcon />
            : itemTone(item) === 'notion' ? 'N' : 'Aa'}
    </span>
  );
}

const ImageIcon = () => <svg className="cx-stack-image" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-8 8" /></svg>;

function FileMark({ item }: { item: SavedItem }) {
  return (
    <>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 7h14M5 12h9M5 17h11" /></svg>
      <b>{formatLabel(item)}</b>
    </>
  );
}

function SiteLogo({ site }: { site: string }) {
  const gradient = useId();
  return (
    <svg className="cx-logo" viewBox="0 0 100 100" aria-hidden="true">
      {site === 'youtube' ? (
        <><rect x="4" y="16" width="92" height="68" rx="22" fill="#FF0033" /><path d="M41 35 66 50 41 65z" fill="#fff" /></>
      ) : site === 'linkedin' ? (
        <><rect x="6" y="6" width="88" height="88" rx="22" fill="#0A66C2" /><path fill="#fff" d="M25 42h11v35H25zM30.5 24a6.3 6.3 0 1 1 0 12.6 6.3 6.3 0 0 1 0-12.6ZM43 42h10.4v4.8c1.5-2.8 5.1-5.7 10.5-5.7 11.2 0 13.3 7.4 13.3 17V77H66.4V60.2c0-4 0-9.2-5.6-9.2s-6.5 4.4-6.5 8.9V77H43z" /></>
      ) : site === 'x' ? (
        <><rect x="6" y="6" width="88" height="88" rx="22" fill="#000" /><path fill="#fff" d="M56 45.5 76.6 22h-4.9L53.8 42.4 39.5 22H23l21.6 31.4L23 78h4.9l18.9-21.6L61.8 78H78.3L56 45.5Zm-6.7 7.7-2.2-3.1L29.7 25.7h7.5l14 20.1 2.2 3.1 18.3 26.2h-7.5L49.3 53.2Z" /></>
      ) : site === 'instagram' ? (
        <>
          <defs><radialGradient id={gradient} cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285AEB" /></radialGradient></defs>
          <rect x="6" y="6" width="88" height="88" rx="24" fill={`url(#${gradient})`} /><rect x="24" y="24" width="52" height="52" rx="16" fill="none" stroke="#fff" strokeWidth="7" /><circle cx="50" cy="50" r="12.5" fill="none" stroke="#fff" strokeWidth="7" /><circle cx="67" cy="33" r="4" fill="#fff" />
        </>
      ) : (
        <><rect x="6" y="6" width="88" height="88" rx="24" fill="#e07a4f" /><g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"><path d="M44 57a12 12 0 0 0 17 0l9-9a12 12 0 0 0-17-17l-3 3" /><path d="M56 43a12 12 0 0 0-17 0l-9 9a12 12 0 0 0 17 17l3-3" /></g></>
      )}
    </svg>
  );
}
