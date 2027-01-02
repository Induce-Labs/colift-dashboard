import Link from 'next/link';
import { useId, useRef, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react';
import { NavIcon } from '@/shared/components/NavIcon';
import { cn } from '@/shared/lib/cn';
import { readJson, writeJson } from '@/shared/lib/storage';

const KEY = 'colift-memory-menu-open';
const subscribe = (onChange: () => void) => {
  window.addEventListener(KEY, onChange);
  return () => window.removeEventListener(KEY, onChange);
};

/** Whether the user opened or closed it; null leaves it to the page: open inside Memory, closed elsewhere. */
type Choice = boolean | null;
export const chooseMemoryMenu = (choice: Choice) => {
  writeJson(KEY, choice);
  window.dispatchEvent(new Event(KEY));
};

/** Memory's own page, with the pages under it as a dropdown. Resting on Memory opens the dropdown; it stays open until its arrow is clicked or a page elsewhere is picked. */
export function MemoryMenu({ onHub, inside, children }: { onHub: boolean; inside: boolean; children: ReactNode }) {
  const id = useId();
  const choice = useSyncExternalStore(subscribe, () => readJson<Choice>(KEY, null), () => null);
  const open = choice ?? (inside || onHub);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(-Infinity);

  const rest = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || open) return;
    // A short wait, so passing over Memory does not open it.
    timer.current = setTimeout(() => {
      openedAt.current = performance.now();
      chooseMemoryMenu(true);
    }, 120);
  };
  const toggle = () => {
    clearTimeout(timer.current);
    // Pointing at the arrow and clicking it is one gesture: the click must not close what the hover just opened.
    if (open && performance.now() - openedAt.current < 600) return;
    chooseMemoryMenu(!open);
  };

  return (
    <div className={cn('memory-group', open && 'is-open')}>
      <div className="memory-row" onPointerEnter={rest} onPointerLeave={() => clearTimeout(timer.current)}>
        {/* While the dropdown is closed, Memory is marked as the place you are in. */}
        <Link className="nav-link" href="/memory" aria-current={onHub ? 'page' : inside && !open ? 'true' : undefined} onClick={onHub ? toggle : () => chooseMemoryMenu(true)}>
          <span className="nav-icon" aria-hidden="true"><NavIcon id="memory" /></span>
          <span>Memory</span>
        </Link>
        <button type="button" className="memory-arrow" aria-label={open ? 'Hide Memory pages' : 'Show Memory pages'} aria-expanded={open} aria-controls={id} onClick={toggle} />
      </div>
      <div id={id} className="memory-drawer" inert={!open}>
        <div><div className="memory-links" role="group" aria-label="Memory pages">{children}</div></div>
      </div>
    </div>
  );
}
