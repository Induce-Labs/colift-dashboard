/** Near-black accents follow the ink colour, so they stay visible in dark mode. */
export const inkAware = (color: string) => (color === '#111111' ? 'var(--ink)' : color);
