// SVG paths are trusted constants.
const iconPaths: Record<string, string> = {
  overview: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
  memory: '<ellipse cx="8" cy="4" rx="5.5" ry="2"/><path d="M2.5 4v8c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2V4"/><path d="M2.5 8c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2"/>',
  'company-knowledge': '<path d="M3 3.2A1.2 1.2 0 0 1 4.2 2h7.6A1.2 1.2 0 0 1 13 3.2v9.6a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 12.8Z"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3.2"/>',
  contexto: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.2l2.2 1.4"/>',
  collections: '<path d="M2.5 4.5A1.5 1.5 0 0 1 4 3h2.4l1.3 1.5H12A1.5 1.5 0 0 1 13.5 6v5.5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5Z"/>',
  brain: '<circle cx="8" cy="8" r="1.9"/><circle cx="3.5" cy="4.2" r="1.3"/><circle cx="12.5" cy="4.2" r="1.3"/><circle cx="3.5" cy="12" r="1.3"/><circle cx="12.5" cy="12" r="1.3"/><path d="M6.6 6.8 4.6 5.1M9.4 6.8l2-1.7M6.6 9.2l-2 1.8M9.4 9.2l2 1.8"/>',
  connectors: '<path d="M6.4 9.6 9.6 6.4"/><path d="M4.8 11.2a2.2 2.2 0 0 1 0-3.1l1.4-1.4a2.2 2.2 0 0 1 3.1 0"/><path d="M11.2 4.8a2.2 2.2 0 0 1 0 3.1L9.8 9.3a2.2 2.2 0 0 1-3.1 0"/>',
  'memory-mcp': '<rect x="5" y="5" width="6" height="6" rx="1.2"/><path d="M6.5 2.5V5M9.5 2.5V5M6.5 11v2.5M9.5 11v2.5M2.5 6.5H5M2.5 9.5H5M11 6.5h2.5M11 9.5h2.5"/>',
  'to-do': '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5.5 8 1.7 1.7 3.3-3.4"/>',
  calendar: '<rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M5.5 2v2.5M10.5 2v2.5M2.5 7h11"/>',
  tasks: '<path d="M6.5 4.5h7M6.5 8h7M6.5 11.5h7M2.8 4.5h.7M2.8 8h.7M2.8 11.5h.7"/>',
  'experimental-board': '<circle cx="4.5" cy="4.5" r="1.75"/><circle cx="11.5" cy="4.5" r="1.75"/><circle cx="8" cy="11.5" r="1.75"/><path d="M6 5.5 7.2 9.8M10 5.5 8.8 9.8"/>',
  'sketch-board': '<path d="M8 2.2 9.3 5.7 12.8 7 9.3 8.3 8 11.8 6.7 8.3 3.2 7 6.7 5.7Z"/><path d="M12.5 11.2v2M11.5 12.2h2"/>',
  socials: '<circle cx="11.8" cy="3.8" r="1.7"/><circle cx="4.2" cy="8" r="1.7"/><circle cx="11.8" cy="12.2" r="1.7"/><path d="m5.7 7.1 4.6-2.4M5.7 8.9l4.6 2.4"/>',
  outcome: '<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2.7"/><circle cx="8" cy="8" r=".7" fill="currentColor"/>',
  outbound: '<path d="M13.5 2.5 7.5 8.5"/><path d="M13.5 2.5 9.6 13.5 7.5 8.5 2.5 6.4Z"/>',
  seo: '<circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  'search-console': '<path d="M13.2 8.2a5.2 5.2 0 1 1-1.5-3.7"/><path d="M8.5 8h4.8"/>',
  'rank-tracking': '<path d="M2.5 11.5 6 8l2.5 2.5L13.5 5"/><path d="M10 5h3.5v3.5"/>',
  'site-audit': '<rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/>',
  keywords: '<circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  'ai-visibility': '<path d="M8 2.2 9.4 5.8 13 7.2 9.4 8.6 8 12.2 6.6 8.6 3 7.2 6.6 5.8Z"/><path d="M12.5 11.5v2M11.5 12.5h2"/>',
  'domain-overview': '<circle cx="8" cy="8" r="5.5"/><path d="M2.5 8h11M8 2.5a8 8 0 0 1 0 11M8 2.5a8 8 0 0 0 0 11"/>',
  backlinks: '<path d="M6.4 9.6 9.6 6.4"/><path d="M4.8 11.2a2.2 2.2 0 0 1 0-3.1l1.4-1.4a2.2 2.2 0 0 1 3.1 0"/><path d="M11.2 4.8a2.2 2.2 0 0 1 0 3.1L9.8 9.3a2.2 2.2 0 0 1-3.1 0"/>',
  code: '<path d="M5.5 5 2.5 8l3 3M10.5 5l3 3-3 3M8.8 3.5l-1.6 9"/>',
  ads: '<path d="M8 2.2 13.5 8 8 13.8 2.5 8Z"/><path d="M8 5.4 10.6 8 8 10.6 5.4 8Z"/>',
  analytics: '<path d="M3 13V8.5M8 13V4.5M13 13V6.5"/>',
};

export function NavIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconPaths[id] ?? iconPaths.overview }} />
  );
}
