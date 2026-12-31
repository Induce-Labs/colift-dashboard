import { notFound } from 'next/navigation';
import { MemoryScreen, manifest } from '@/domains/memory';

export const metadata = { title: manifest.title };

export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const [section, ...rest] = (await params).section ?? [];
  if (rest.length || (section && !manifest.sections?.some((item) => item.id === section))) notFound();
  return <MemoryScreen section={section} />;
}
