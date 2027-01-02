import { usePathname } from 'next/navigation';
import { Fragment, startTransition, useRef, useState, type ReactNode } from 'react';

/** The page at each address, loaded when it is needed. Passed in from app/. */
export type PagePreviews = Record<string, () => Promise<ReactNode>>;

interface Preview { href: string; from: string; left: number; page: ReactNode }

/** Shows the page behind a hovered link, once the pointer rests on it. Every move starts the wait again, so passing over links shows nothing. */
export function useNavPreview(previews: PagePreviews) {
  const pathname = usePathname();
  const [preview, setPreview] = useState<Preview | null>(null);
  const latest = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const warmed = useRef(false);
  // After a click the preview stays until the real page has taken its place.
  const shown = preview?.from === pathname ? preview : null;

  /** Drops a preview that is still on its way, and leaves the one on screen. */
  const hold = () => {
    clearTimeout(timer.current);
    latest.current = null;
  };
  const hide = () => {
    hold();
    setPreview(null);
  };
  /** "picked": a page was just chosen, so the pointer is probably on its way to it. */
  const show = (link: HTMLElement, picked: boolean) => {
    if (!warmed.current) {
      // Fetch every page once the pointer is in the sidebar, so switching between them never waits.
      warmed.current = true;
      for (const load of Object.values(previews)) load().catch(() => {});
    }
    const href = link.getAttribute('href') ?? '';
    clearTimeout(timer.current);
    latest.current = link;
    const load = previews[href];
    if (!load || shown?.href === href) return;
    const wait = picked ? 400 : shown ? 90 : 150;
    // Your own page comes back when the pointer rests on its link, not when it only passes by.
    if (href === pathname) {
      timer.current = setTimeout(() => setPreview(null), wait);
      return;
    }
    timer.current = setTimeout(async () => {
      try {
        const page = await load();
        const left = link.closest<HTMLElement>('.sidebar')?.offsetWidth ?? 0;
        // The page on screen stays until the next one is fully drawn.
        if (latest.current === link) startTransition(() => setPreview({ href, from: pathname, left, page }));
      } catch {
        // A preview is only an extra; the link itself still works.
        if (latest.current === link) hide();
      }
    }, wait);
  };
  return { preview: shown, show, hold, hide };
}

/** Lies over the current page, which stays as it is underneath. Nothing in it can be clicked or focused. */
export function NavPreview({ preview }: { preview: Preview | null }) {
  if (!preview) return null;
  return <div className="nav-preview" style={{ left: preview.left }} inert><Fragment key={preview.href}>{preview.page}</Fragment></div>;
}
