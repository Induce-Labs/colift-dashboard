import { asUser } from '@/integrations/contexo/route';

/** Everything the Memory screens show, in one request. */
export function GET(request: Request) {
  return asUser(request, async (contexo) => {
    const [items, collections, grants] = await Promise.all([contexo.items(), contexo.collections(), contexo.grants().catch(() => [])]);
    const members = await Promise.all(collections.map(async (c) => ({ ...c, itemIds: (await contexo.collectionItems(c.id)).map((item) => item.id) })));
    return { items, collections: members, grants };
  });
}
