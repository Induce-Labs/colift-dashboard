import { expect, it } from 'vitest';
import { formatLabel, groupOf, replaceItem } from '../services/formats';

const item = (collectionId: string, change: object) => ({ id: '1', title: 'Note', collectionId, source: 'Web', url: '', snippet: '', savedAt: '', pinned: false, ...change });

it.each([
  [{ url: 'https://www.youtube.com/watch?v=1' }, 'youtube'],
  [{ url: 'https://youtu.be/1' }, 'youtube'],
  [{ url: 'https://x.com/a', source: 'Article' }, 'x'],
  [{ url: 'https://netflix.com', source: 'X' }, 'websites'],
  [{ url: 'https://linkedin.com.evil.test' }, 'websites'],
  [{ source: 'LinkedIn' }, 'linkedin'],
  [{ url: 'https://' }, 'others'],
  [{}, 'others'],
])('files link %o under %s', (change, group) => expect(groupOf(item('links', change))).toBe(group));

it.each([
  [{ title: 'Deck v2.final.PDF' }, 'pdfs'],
  [{ source: 'PDF' }, 'pdfs'],
  [{ title: 'Plan.docx', source: 'PDF' }, 'documents'],
  [{ url: 'https://a.test/data.csv?x=1' }, 'spreadsheets'],
  [{ title: 'Node.js' }, 'other'],
])('files format %o under %s', (change, group) => expect(groupOf(item('other-formats', change))).toBe(group));

it('replaces and removes items inside folders', () => {
  const file = { ...item('texts', {}), id: 'file' };
  const list = [{ ...item('imported-folders', {}), id: 'folder', files: [file] }, { ...item('links', {}), id: 'link' }];
  expect(replaceItem(list, 'file', { ...file, title: 'New' })[0]!.files![0]!.title).toBe('New');
  expect(replaceItem(list, 'file', null)[0]!.files).toEqual([]);
  expect(replaceItem(list, 'folder', null).map((i) => i.id)).toEqual(['link']);
});

it.each([
  ['links', { url: 'https://x.com/a/status/12' }, 'Tweet'],
  ['links', { url: 'https://x.com/a' }, 'Link'],
  ['texts', { source: 'Notion' }, 'Notion'],
  ['imported-folders', { source: 'Google Drive' }, 'Drive folder'],
  ['other-formats', { title: 'a.docx' }, 'DOCX'],
  ['col-mine', { url: 'https://youtu.be/1' }, 'Video'],
])('labels %s %o as %s', (type, change, label) => expect(formatLabel(item(type, change))).toBe(label));
