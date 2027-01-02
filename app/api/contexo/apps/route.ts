import { asUser, body, text } from '@/integrations/contexo/route';

/** Changes what a connected AI app can read: `collectionIds` null means every Collection. */
export function POST(request: Request) {
  return asUser(request, async (contexo) => {
    const input = await body(request);
    const clientId = text(input.clientId);
    if (input.revoke === true) return contexo.revokeGrant(clientId);
    const ids = Array.isArray(input.collectionIds) ? input.collectionIds.map(text).filter(Boolean) : null;
    return contexo.approveGrant(clientId, ids);
  });
}
