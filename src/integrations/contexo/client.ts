/** Typed calls to Contexo's REST API, always as the signed-in user. Server only. */
export interface ContexoItem { id: string; content_type: string; title: string | null; source_url: string | null; source_domain: string | null; extracted_text?: string | null; created_at: string }
export interface ContexoCollection { id: string; name: string; description: string | null; item_count: number }
export interface ContexoGrant { client_id: string; space_ids: string[] | null; all_spaces: boolean; revoked_at: string | null }
export interface NewItem { title: string; source_url?: string; extracted_text?: string; content_type_hint?: string }

export class ContexoError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Where saves go when no Collection is chosen. */
export const DEFAULT_COLLECTION = 'General';

export function contexoClient(apiUrl: string, accessToken: string) {
  async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
    const response = await fetch(`${apiUrl}${path}`, {
      method,
      headers: { Accept: 'application/json', Authorization: `Bearer ${accessToken}`, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
    });
    if (!response.ok) {
      const problem = (await response.json().catch(() => null)) as { error?: { message?: string }; detail?: unknown } | null;
      throw new ContexoError(response.status, problem?.error?.message ?? 'Contexo could not complete the request.');
    }
    return (response.status === 204 ? undefined : await response.json()) as T;
  }

  const id = encodeURIComponent;
  const api = {
    me: () => call<{ user_id: string; email: string | null; name: string | null }>('GET', '/me'),
    items: () => call<{ items: ContexoItem[] }>('GET', '/items?limit=200').then((r) => r.items),
    item: (itemId: string) => call<ContexoItem>('GET', `/items/${id(itemId)}`),
    createItem: (item: NewItem) => call<ContexoItem>('POST', '/items', item),
    deleteItem: (itemId: string) => call<void>('DELETE', `/items/${id(itemId)}`),
    collections: () => call<{ items: ContexoCollection[] }>('GET', '/spaces').then((r) => r.items),
    createCollection: (name: string, description?: string) => call<ContexoCollection>('POST', '/spaces', { name, description }),
    deleteCollection: (collectionId: string) => call<void>('DELETE', `/spaces/${id(collectionId)}`),
    collectionItems: (collectionId: string) => call<{ items: ContexoItem[] }>('GET', `/spaces/${id(collectionId)}/items`).then((r) => r.items),
    addToCollection: (collectionId: string, itemIds: string[]) => call<void>('POST', `/spaces/${id(collectionId)}/items`, { item_ids: itemIds }),
    removeFromCollection: (collectionId: string, itemId: string) => call<void>('DELETE', `/spaces/${id(collectionId)}/items/${id(itemId)}`),
    search: (query: string, spaceIds: string[]) => call<unknown>('POST', '/retrieval/search', { query, space_ids: spaceIds }),
    grants: () => call<{ items: ContexoGrant[] }>('GET', '/mcp-oauth-grants').then((r) => r.items),
    revokeGrant: (clientId: string) => call<void>('POST', '/mcp-oauth-grants/revoke', { client_id: clientId }),
    approveGrant: (clientId: string, spaceIds: string[] | null) =>
      call<unknown>('POST', '/mcp-oauth-grants', spaceIds ? { client_id: clientId, space_ids: spaceIds } : { client_id: clientId, all_spaces: true }),

    /** Saves an item into a Collection. AI apps only see items that are in one. */
    async save(item: NewItem, collectionId?: string) {
      const target = collectionId
        ?? (await api.collections()).find((c) => c.name === DEFAULT_COLLECTION)?.id
        ?? (await api.createCollection(DEFAULT_COLLECTION)).id;
      const saved = await api.createItem(item);
      await api.addToCollection(target, [saved.id]);
      return { item: saved, collectionId: target };
    },
  };
  return api;
}

export type ContexoClient = ReturnType<typeof contexoClient>;
