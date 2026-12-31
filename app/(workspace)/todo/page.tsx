import { TodoScreen, manifest } from '@/features/todo';

export const metadata = { title: manifest.title };

export default function Page() {
  return <TodoScreen />;
}
