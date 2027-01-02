import { asUser, body, text } from '@/integrations/contexo/route';

export function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return asUser(request, async (contexo) => contexo.addToCollection((await params).id, [text((await body(request)).itemId)]));
}
