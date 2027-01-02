import { asUser } from '@/integrations/contexo/route';

export function DELETE(request: Request, { params }: { params: Promise<{ id: string; itemId: string }> }) {
  return asUser(request, async (contexo) => {
    const { id, itemId } = await params;
    return contexo.removeFromCollection(id, itemId);
  });
}
