import { notFound } from 'next/navigation';
import { MemoryScreen, manifest } from '@/domains/memory';

// Prerendered like every other page, so opening it never shows a loading flash.
export function generateStaticParams() {
  return [{ section: [] }, ...(manifest.sections ?? []).map((item) => ({ section: [item.id] }))];
}

export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const [section, ...rest] = (await params).section ?? [];
  if (rest.length || (section && !manifest.sections?.some((item) => item.id === section))) notFound();
  return <MemoryScreen section={section} />;
}
