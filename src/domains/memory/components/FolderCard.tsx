import { useId } from 'react';
import type { FolderTone } from '../types';

/** Artwork colours per tone: two streaks over a deep base. */
const ART: Record<FolderTone, [string, string, string]> = {
  links: ['#ff8a4c', '#ffd166', '#7a1f2b'],
  images: ['#3f8cff', '#8fe3ff', '#141f52'],
  texts: ['#8b8998', '#d6d6de', '#3b3a46'],
  files: ['#9a6bff', '#ff9ec0', '#22124d'],
  folders: ['#ff5f96', '#ffb38f', '#3b1d5e'],
  notion: ['#ffc233', '#ff8a4c', '#4a2a0b'],
};

const BACK = 'M330 60Q330 40 310 40H184C164 40 160 8 136 8H30Q10 8 10 28V232Q10 252 30 252H310Q330 252 330 232Z';
const FRONT = 'M330 94Q330 74 310 74H204C180 74 180 108 152 108H30Q10 108 10 128V232Q10 252 30 252H310Q330 252 330 232Z';

export function PlusIcon() {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M8 3.25v9.5M3.25 8h9.5" /></svg>;
}

/**
 * Glass folder: colour artwork behind a frosted front. Purely visual; callers wrap it in their own button or link.
 * `arrow={false}` leaves the corner free for an actions menu.
 */
export function FolderCard({ tone, name, note, source, arrow = true }: { tone: FolderTone; name: string; note: string; source?: string; arrow?: boolean }) {
  const id = useId();
  const [first, second, base] = ART[tone];
  const art = (
    <>
      <rect width="340" height="264" fill={base} />
      <g filter={`url(#blur${id})`} transform="rotate(-32 170 130)">
        <rect x="-20" y="40" width="240" height="46" fill={first} />
        <rect x="90" y="104" width="300" height="40" fill={second} />
        <rect x="-60" y="162" width="260" height="34" fill="#ffffff" opacity=".85" />
        <rect x="150" y="196" width="220" height="44" fill={first} />
        <rect x="40" y="0" width="200" height="22" fill={second} />
      </g>
    </>
  );
  return (
    <span className="cx-folder">
      <svg viewBox="0 0 340 264" className="cx-folder-art" aria-hidden="true">
        <defs>
          <filter id={`blur${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="17" /></filter>
          <clipPath id={`back${id}`}><path d={BACK} /></clipPath>
          <clipPath id={`front${id}`}><path d={FRONT} /></clipPath>
          <linearGradient id={`glass${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--surface)" stopOpacity=".35" />
            <stop offset=".42" stopColor="var(--surface)" stopOpacity=".62" />
            <stop offset=".8" stopColor="var(--surface)" stopOpacity=".98" />
          </linearGradient>
        </defs>
        <path d={BACK} transform="translate(0 6)" fill="#000000" opacity=".08" />
        <g className="cx-folder-back"><g clipPath={`url(#back${id})`}>{art}</g></g>
        <g className="cx-folder-front">
          <g clipPath={`url(#front${id})`}>
            <g transform="translate(14 10) scale(1.04)">{art}</g>
            <rect y="70" width="340" height="190" fill={`url(#glass${id})`} />
          </g>
          <path d={FRONT} fill="none" stroke="#ffffff" strokeOpacity=".6" strokeWidth="1.5" />
        </g>
      </svg>
      <span className="cx-folder-label">
        <strong>{name}</strong>
        <span>{source && <b className="cx-source">{source}</b>}{note}</span>
      </span>
      {arrow && (
        <span className="cx-folder-btn" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
        </span>
      )}
    </span>
  );
}
