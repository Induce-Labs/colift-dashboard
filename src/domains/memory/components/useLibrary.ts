'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ContexoCollection, ContexoGrant, ContexoItem } from '@/integrations/contexo/client';
import type { Collection, SavedItem } from '../types';

export interface Library {
  items: SavedItem[];
  collections: (Collection & { itemIds: string[] })[];
  grants: ContexoGrant[];
}

const TYPES: Record<string, string> = { link: 'links', image: 'images-screenshots', pdf: 'other-formats', text: 'texts' };

export const toSaved = (item: ContexoItem): SavedItem => ({
  id: item.id,
  title: item.title || item.source_url || 'Untitled',
  collectionId: TYPES[item.content_type] ?? 'other-formats',
  source: item.source_domain || 'Saved',
  url: item.source_url ?? '',
  snippet: item.extracted_text ?? '',
  savedAt: new Date(item.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }),
  pinned: false,
});

const toCollection = (c: ContexoCollection & { itemIds: string[] }) =>
  ({ id: c.id, name: c.name, description: c.description ?? '', color: 'lavender', sheets: ['Notes', 'Clips'], glyph: '✦', builtin: false, itemIds: c.itemIds });

export async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`/api/contexo/${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw Object.assign(new Error(result.error ?? 'Something went wrong.'), { status: response.status });
  return result;
}

/** The signed-in person's library, reloaded after every change. */
export function useLibrary() {
  const [library, setLibrary] = useState<Library | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const [notice, setNotice] = useState('');

  const fail = useCallback((error: Error & { status?: number }) => {
    if (error.status === 401) setSignedOut(true);
    else setNotice(error.message);
  }, []);

  const load = useCallback(
    () =>
      request<{ items: ContexoItem[]; collections: (ContexoCollection & { itemIds: string[] })[]; grants: ContexoGrant[] }>('library')
        .then((data) => setLibrary({ items: data.items.map(toSaved), collections: data.collections.map(toCollection), grants: data.grants }))
        .catch(fail),
    [fail],
  );
  useEffect(() => {
    void load();
  }, [load]);

  /** Makes a change, reloads, and reports it. Returns whether it worked. */
  const change = async (path: string, method: string, body: unknown, done: string) => {
    setNotice('Saving…');
    try {
      await request(path, method, body);
      await load();
      setNotice(done);
      return true;
    } catch (error) {
      fail(error as Error & { status?: number });
      return false;
    }
  };

  return { library, signedOut, notice, change, fail };
}
