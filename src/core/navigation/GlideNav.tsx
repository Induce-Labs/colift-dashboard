import { useRef, useState, type PointerEvent, type ReactNode, type TransitionEvent } from 'react';

/** The sidebar's links, with one highlight that glides to the link under the pointer. It fades in where the pointer arrives. */
/** The link at an element; the arrow beside a dropdown's page counts as that page. */
const linkAt = (element: Element | null) => element?.closest<HTMLElement>('.nav-link') ?? element?.closest('.nav-menu-row')?.querySelector<HTMLElement>('.nav-link');

interface Props {
  /** The pointer moves on a link. "picked" is true from clicking a link until the pointer leaves the sidebar. */
  onPeek: (link: HTMLElement, picked: boolean) => void;
  /** The pointer is between links, or the links start moving under it. */
  onHold: () => void;
  onLeave: () => void;
  children: ReactNode;
}

export function GlideNav({ onPeek, onHold, onLeave, children }: Props) {
  const [hover, setHover] = useState({ top: 0, left: 0, width: 0, height: 0, shown: false, gliding: false });
  const leave = () => setHover((now) => ({ ...now, shown: false }));
  const follow = (target: EventTarget) => {
    const link = linkAt(target as Element);
    // The Agents heading folds its links away, so the highlight must not wait on one of them.
    if ((target as Element).closest('summary')) leave();
    if (link) setHover((now) => ({ top: link.offsetTop, left: link.offsetLeft, width: link.offsetWidth, height: link.offsetHeight, shown: true, gliding: now.shown }));
  };
  const clicked = useRef<{ x: number; y: number } | null>(null);
  const picked = useRef(false);
  const sliding = useRef(false);
  const peek = (event: PointerEvent<HTMLElement>) => {
    // After a click another link can slide under the pointer. Only a real move asks for its preview.
    if (clicked.current && Math.hypot(event.clientX - clicked.current.x, event.clientY - clicked.current.y) < 24) return;
    clicked.current = null;
    const link = linkAt(event.target as Element);
    if (!link) onHold();
    else if (event.pointerType === 'mouse' && !sliding.current) onPeek(link, picked.current);
  };
  // Links below a dropdown move while it opens and closes. The highlight and preview settle on what ends up under the pointer.
  const slide = (event: TransitionEvent<HTMLElement>, moving: boolean) => {
    if (event.propertyName !== 'grid-template-rows') return;
    sliding.current = moving;
    const link = linkAt(event.currentTarget.querySelector('.nav-link:hover, .nav-menu-row:hover'));
    if (moving) {
      onHold();
      // The highlight lets go of a link that is about to move.
      if (link && link.offsetTop > (event.target as HTMLElement).offsetTop) leave();
      return;
    }
    if (!link) return leave();
    follow(link);
    if (!clicked.current) onPeek(link, picked.current);
  };
  const { top, left, width, height, shown, gliding } = hover;
  return (
    <nav
      id="navigation"
      aria-label="Workspace navigation"
      onPointerOver={(event) => follow(event.target)}
      onPointerMove={peek}
      onClick={(event) => {
        clicked.current = { x: event.clientX, y: event.clientY };
        if ((event.target as Element).closest('a')) picked.current = true;
      }}
      onPointerLeave={() => { clicked.current = null; picked.current = false; leave(); onLeave(); }}
      onTransitionRun={(event) => slide(event, true)}
      onTransitionEnd={(event) => slide(event, false)}
      onFocus={(event) => follow(event.target)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) leave(); }}
    >
      <span className={`nav-glide${shown ? ' is-shown' : ''}${gliding ? ' is-gliding' : ''}`} style={{ width, height, transform: `translate(${left}px, ${top}px)` }} aria-hidden="true" />
      {children}
    </nav>
  );
}
