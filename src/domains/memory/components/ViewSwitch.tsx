import type { LibraryView } from '../types';

const OPTIONS = [
  ['folder', 'Folder', 'M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z'],
  ['list', 'List', 'M9 6h11M9 12h11M9 18h11M4 6h.5M4 12h.5M4 18h.5'],
] as const;

/** Folder or list, with one highlight that glides between them. */
export function ViewSwitch({ view, onChange }: { view: LibraryView; onChange: (view: LibraryView) => void }) {
  return (
    <div className="cx-switch" role="group" aria-label="View">
      {OPTIONS.map(([id, label, path]) => (
        <button key={id} type="button" aria-pressed={view === id} onClick={() => onChange(id)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
          {label}
        </button>
      ))}
    </div>
  );
}
