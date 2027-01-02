import type { FolderTone, SavedItem } from '../types';

const TYPE_TONES: Record<string, FolderTone> = { 'imported-folders': 'folders', links: 'links', 'images-screenshots': 'images', texts: 'texts', 'other-formats': 'files' };
export const typeTone = (type: string): FolderTone => TYPE_TONES[type] ?? 'texts';

/** An item's built-in type. One saved straight into a user's own collection is a link or a note. */
export const typeOf = (item: SavedItem) => (item.collectionId in TYPE_TONES ? item.collectionId : /^https?:/i.test(item.url) ? 'links' : 'texts');

const isNotion = (item: SavedItem) => /notion/i.test(item.source);
export const isFolder = (item: SavedItem) => item.collectionId === 'imported-folders';
export const providerOf = (folder: SavedItem) => (isNotion(folder) ? 'Notion' : 'Drive');

/** Pages and folders from Notion have a colour of their own. */
export function itemTone(item: SavedItem): FolderTone {
  return isNotion(item) && (isFolder(item) || typeOf(item) === 'texts') ? 'notion' : typeTone(typeOf(item));
}

const COLLECTION_TONES: FolderTone[] = ['files', 'images', 'texts', 'links', 'notion', 'folders'];

/** A stable colour per collection, so it looks the same on every visit. */
export function collectionTone(id: string): FolderTone {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return COLLECTION_TONES[hash % COLLECTION_TONES.length]!;
}

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** Fixed folders inside a type. Types that are not listed show their items directly. */
export const GROUPS: Record<string, { id: string; name: string }[]> = {
  links: [
    { id: 'linkedin', name: 'LinkedIn' },
    { id: 'youtube', name: 'YouTube' },
    { id: 'x', name: 'X' },
    { id: 'instagram', name: 'Instagram' },
    { id: 'websites', name: 'Websites' },
    { id: 'others', name: 'Others' },
  ],
  'other-formats': [
    { id: 'pdfs', name: 'PDFs' },
    { id: 'documents', name: 'Documents' },
    { id: 'text-files', name: 'Text files' },
    { id: 'spreadsheets', name: 'Spreadsheets' },
    { id: 'presentations', name: 'Presentations' },
    { id: 'other', name: 'Other' },
  ],
};

const SITES: [id: string, host: RegExp, source: RegExp][] = [
  ['linkedin', /(^|\.)linkedin\.com$/, /^linkedin\b/i],
  ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/, /^youtube\b/i],
  ['x', /(^|\.)(x|twitter)\.com$/, /^(x|twitter)\b/i],
  ['instagram', /(^|\.)instagram\.com$/, /^instagram\b/i],
];

const EXTENSIONS: Record<string, string[]> = {
  pdfs: ['pdf'],
  documents: ['doc', 'docx', 'odt', 'rtf'],
  'text-files': ['txt', 'md'],
  spreadsheets: ['xls', 'xlsx', 'csv', 'ods'],
  presentations: ['ppt', 'pptx', 'odp'],
};

/** A file's extension from its title or link, or from a source such as "PDF". */
export function extensionOf(item: SavedItem): string {
  const match = [item.title, item.url].map((text) => /\.([a-z]{2,5})(?:$|[?#])/i.exec(text.trim())?.[1]?.toLowerCase()).find((ext) => ext && Object.values(EXTENSIONS).flat().includes(ext));
  return match ?? item.source.trim().toLowerCase();
}

/** Which of its type's folders an item belongs in. */
export function groupOf(item: SavedItem): string {
  if (item.collectionId === 'other-formats') {
    const extension = extensionOf(item);
    return Object.keys(EXTENSIONS).find((id) => EXTENSIONS[id]!.includes(extension)) ?? 'other';
  }
  // The address decides; the source label only counts when there is no web address.
  const host = /^https?:\/\//i.test(item.url) && URL.canParse(item.url) ? new URL(item.url).hostname : '';
  const site = SITES.find(([, address, source]) => (host ? address.test(host) : source.test(item.source)));
  return site?.[0] ?? (host ? 'websites' : 'others');
}

/** The list with one item, at the top level or inside a folder, swapped for `next` or removed. */
export function replaceItem(list: SavedItem[], id: string, next: SavedItem | null): SavedItem[] {
  return list.flatMap((item) => {
    if (item.id === id) return next ?? [];
    return item.files ? { ...item, files: replaceItem(item.files, id, next) } : item;
  });
}

/** What a list calls an item: Video, Tweet, PDF, Notion and so on. */
export function formatLabel(item: SavedItem): string {
  if (isFolder(item)) return `${providerOf(item)} folder`;
  if (typeOf(item) === 'images-screenshots') return 'Image';
  if (typeOf(item) === 'texts') return isNotion(item) ? 'Notion' : 'Text';
  const group = groupOf(item);
  if (item.collectionId === 'other-formats') return group === 'other' ? 'File' : extensionOf(item).toUpperCase();
  if (group === 'youtube') return 'Video';
  if (group === 'x' && /\/status\/\d/.test(item.url)) return 'Tweet';
  if (group === 'instagram' && /\/reels?\//.test(item.url)) return 'Reel';
  if (group === 'linkedin' && /\/pulse\//.test(item.url)) return 'Article';
  if ((group === 'instagram' && /\/p\//.test(item.url)) || (group === 'linkedin' && /\/(posts|feed\/update)\//.test(item.url))) return 'Post';
  return 'Link';
}
