import { useEffect, useRef, type PointerEvent } from 'react';

const gap = 8;

/** A small handle to drag in place of the browser's scrollbar, which cannot fade. Give the id of a scrolling box, or nothing for the page. */
export function ScrollPill({ of }: { of?: string }) {
  const pill = useRef<HTMLDivElement>(null);
  const grip = useRef<{ y: number; from: number } | null>(null);
  const find = () => (of ? document.getElementById(of) : document.documentElement);
  const measure = (box: HTMLElement) => ({
    room: box.scrollHeight - box.clientHeight,
    travel: box.clientHeight - (pill.current?.offsetHeight ?? 0) - gap * 2,
  });

  useEffect(() => {
    const box = find();
    if (!box) return;
    const place = () => {
      // As long as the share of the content on screen, like a scrollbar. The stylesheet sets the shortest.
      if (pill.current) pill.current.style.height = `${((box.clientHeight - gap * 2) * box.clientHeight) / box.scrollHeight}px`;
      const { room, travel } = measure(box);
      const shown = room > 1 && travel > 0;
      pill.current?.classList.toggle('is-shown', shown);
      // With nothing left to scroll it fades out where it is.
      if (shown && pill.current) pill.current.style.transform = `translateY(${box.offsetTop + gap + (box.scrollTop / room) * travel}px)`;
    };
    const sizes = new ResizeObserver(place);
    for (const part of [box, ...box.children]) sizes.observe(part);
    const scroller = of ? box : window;
    scroller.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      sizes.disconnect();
      scroller.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- find and measure only read refs and "of"
  }, [of]);

  const grab = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add('is-held');
    grip.current = { y: event.clientY, from: find()?.scrollTop ?? 0 };
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const box = find();
    if (!grip.current || !box) return;
    const { room, travel } = measure(box);
    box.scrollTop = grip.current.from + ((event.clientY - grip.current.y) * room) / travel;
  };
  const release = (event: PointerEvent<HTMLDivElement>) => {
    grip.current = null;
    event.currentTarget.classList.remove('is-held');
  };
  return <div ref={pill} className={of ? 'scroll-pill' : 'scroll-pill scroll-pill--page'} aria-hidden="true" onPointerDown={grab} onPointerMove={drag} onLostPointerCapture={release} />;
}
