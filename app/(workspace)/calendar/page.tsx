import { CalendarScreen, manifest } from '@/features/calendar';

export const metadata = { title: manifest.title };

export default function Page() {
  return <CalendarScreen />;
}
