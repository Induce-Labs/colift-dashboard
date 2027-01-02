import { asUser } from '@/integrations/contexo/route';

export function GET(request: Request) {
  return asUser(request, async (contexo) => {
    const query = new URL(request.url).searchParams.get('q')?.trim();
    // Contexo searches at most ten Collections at once.
    const ids = (await contexo.collections()).slice(0, 10).map((c) => c.id);
    return query && ids.length ? contexo.search(query, ids) : { results: [] };
  });
}
