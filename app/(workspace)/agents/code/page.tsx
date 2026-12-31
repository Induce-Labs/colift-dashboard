import { CodeScreen, manifest } from '@/domains/agents/code';

export const metadata = { title: manifest.title };

export default function Page() {
  return <CodeScreen />;
}
