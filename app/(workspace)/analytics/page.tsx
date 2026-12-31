import { AnalyticsScreen, manifest } from '@/features/analytics';

export const metadata = { title: manifest.title };

export default function Page() {
  return <AnalyticsScreen />;
}
