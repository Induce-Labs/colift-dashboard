import { asUser, body, text } from '@/integrations/contexo/route';

export function POST(request: Request) {
  return asUser(request, async (contexo) => {
    const input = await body(request);
    return contexo.createCollection(text(input.name), text(input.description) || undefined);
  });
}
