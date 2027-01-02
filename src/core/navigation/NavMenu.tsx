import Link from 'next/link';
import { useId, useRef, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react';
import { NavIcon } from '@/shared/components/NavIcon';
import { cn } from '@/shared/lib/cn';
import { readJson, writeJson } from '@/shared/lib/storage';
import { hashRoutes, inMenu, type MenuId } from './routes';

const CHANGED = 'colift-nav-menu';
const key = (menu: MenuId) => `colift-${menu}-menu-open`;
const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
};

/** Whether the user opened or closed it; null leaves it to the page: open inside that part of the dashboard, closed elsewhere. */
type Choice = boolean | null;
/** Dropdowns open only because the pointer rested on them. */
const peeked = new Set<MenuId>();
export const chooseMenu = (menu: MenuId, choice: Choice) => {
  peeked.delete(menu);
  writeJson(key(menu), choice);
  window.dispatchEvent(new Event(CHANGED));
};
/** The pointer left the sidebar without picking anything. */
export const closePeeked = () => {
  peeked.clear();
  window.dispatchEvent(new Event(CHANGED));
};

/** A page such as Memory or SEO, with the pages under it as a dropdown. Resting on it opens the dropdown; it closes again when the pointer leaves the sidebar, unless one of its pages is picked or it is clicked open. */
export function NavMenu({ menu, label, current, children }: { menu: MenuId; label: string; /** The id of the page on screen. */ current: string; children: ReactNode }) {
  const id = useId();
  const choice = useSyncExternalStore(subscribe, () => readJson<Choice>(key(menu), null), () => null);
  const peeking = useSyncExternalStore(subscribe, () => peeked.has(menu), () => false);
  const onHub = current === menu;
  const inside = inMenu(menu, current);
  const open = peeking || (choice ?? inside);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(-Infinity);

  const rest = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || open) return;
    // A short wait, so passing over it does not open it.
    timer.current = setTimeout(() => {
      openedAt.current = performance.now();
      peeked.add(menu);
      window.dispatchEvent(new Event(CHANGED));
    }, 120);
  };
  const toggle = () => {
    clearTimeout(timer.current);
    // Pointing at the arrow and clicking it is one gesture: the click keeps what the hover just opened.
    chooseMenu(menu, !open || performance.now() - openedAt.current < 600);
  };

  return (
    <div className={cn('nav-menu', open && 'is-open')}>
      <div className="nav-menu-row" onPointerEnter={rest} onPointerLeave={() => clearTimeout(timer.current)}>
        {/* While the dropdown is closed, its heading is marked as the place you are in. */}
        <Link className="nav-link" href={hashRoutes[menu]!} aria-current={onHub ? 'page' : inside && !open ? 'true' : undefined} onClick={onHub ? toggle : () => chooseMenu(menu, true)}>
          <span className="nav-icon" aria-hidden="true"><NavIcon id={menu} /></span>
          <span>{label}</span>
        </Link>
        <button type="button" className="nav-menu-arrow" aria-label={`${open ? 'Hide' : 'Show'} ${label} pages`} aria-expanded={open} aria-controls={id} onClick={toggle} />
      </div>
      <div id={id} className="nav-menu-drawer" inert={!open}>
        <div><div className="nav-menu-links" role="group" aria-label={`${label} pages`}>{children}</div></div>
      </div>
    </div>
  );
}
