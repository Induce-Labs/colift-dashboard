'use client';

import { useEffect, useState } from 'react';
import type { ContexoItem } from '@/integrations/contexo/client';
import type { SavedItem } from '../types';
import { ItemPage } from './LibraryParts';
import { request, toSaved } from './useLibrary';

/** The list leaves out saved text, so an opened item is fetched on its own. */
export function ItemDetail({ item }: { item: SavedItem }) {
  const [full, setFull] = useState(item);
  useEffect(() => {
    void request<ContexoItem>(`items/${item.id}`).then((data) => setFull(toSaved(data))).catch(() => {});
  }, [item.id]);
  return <ItemPage item={full} />;
}
