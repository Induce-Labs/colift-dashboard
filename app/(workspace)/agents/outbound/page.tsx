import { OutboundScreen, manifest } from '@/domains/agents/outbound';

export const metadata = { title: manifest.title };

export default function Page() {
  return <OutboundScreen />;
}
