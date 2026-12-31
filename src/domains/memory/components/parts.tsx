export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div className="mem-search-wrap">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="7.2" cy="7.2" r="4.5" /><path d="m10.6 10.6 2.9 2.9" /></svg>
      <input type="search" className="mem-search" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

export function Chips({ label, options, active, onPick }: { label: string; options: { id: string; name: string; count: number }[]; active: string; onPick: (id: string) => void }) {
  return (
    <div className="mem-filters" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.id} type="button" className="mem-chip" aria-pressed={option.id === active} onClick={() => onPick(option.id)}>
          {option.name} <span className="tabular-nums" style={{ color: 'var(--muted-light)' }}>{option.count}</span>
        </button>
      ))}
    </div>
  );
}

export function FolderGlyph({ glyph }: { glyph: string }) {
  if (glyph !== 'img') return <>{glyph || '✦'}</>;
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="3" width="11" height="10" rx="1.8" /><circle cx="6" cy="6.5" r="1" /><path d="m13.5 10.5-3-3-4.5 4.5" /></svg>
  );
}

/** Trimmed string values of a form's named fields. */
export function formValues(form: HTMLFormElement): (name: string) => string {
  const data = new FormData(form);
  return (name) => String(data.get(name) ?? '').trim();
}
