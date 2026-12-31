import { SeoScreen, manifest } from '@/domains/agents/seo';

export const metadata = { title: manifest.title };

export default function Page() {
  return <SeoScreen />;
}
