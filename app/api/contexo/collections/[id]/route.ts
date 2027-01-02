import { asUser } from '@/integrations/contexo/route';

export function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return asUser(request, async (contexo) => contexo.deleteCollection((await params).id));
}
