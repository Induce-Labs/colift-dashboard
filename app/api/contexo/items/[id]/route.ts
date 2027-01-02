import { asUser } from '@/integrations/contexo/route';

export function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return asUser(request, async (contexo) => contexo.item((await params).id));
}

export function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return asUser(request, async (contexo) => contexo.deleteItem((await params).id));
}
