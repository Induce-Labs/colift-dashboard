import { OutcomeScreen, manifest } from '@/domains/agents/outcome';

export const metadata = { title: manifest.title };

export default function Page() {
  return <OutcomeScreen />;
}
