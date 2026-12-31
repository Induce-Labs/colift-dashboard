/**
 * The click is handled by public/legacy/theme.js, loaded in the root layout,
 * so both apps share one saved preference.
 */
export function ThemeToggle() {
  return (
    <button type="button" data-theme-toggle aria-label="Toggle light or dark theme" className="h-7 w-7 cursor-pointer rounded-lg border border-line text-xs">
      <span className="dark:hidden" aria-hidden="true">☾</span>
      <span className="hidden dark:inline" aria-hidden="true">☀</span>
    </button>
  );
}
