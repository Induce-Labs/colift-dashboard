import { asUser, body, text } from '@/integrations/contexo/route';

export function POST(request: Request) {
  return asUser(request, async (contexo) => {
    const input = await body(request);
    const url = text(input.url);
    const notes = text(input.notes);
    const link = /^https?:\/\//i.test(url) ? url : undefined;
    return contexo.save(
      { title: text(input.title), source_url: link, extracted_text: notes || undefined, content_type_hint: link ? 'link' : 'text' },
      text(input.collectionId) || undefined,
    );
  });
}
