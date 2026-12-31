import { TasksScreen, manifest } from '@/features/tasks';

export const metadata = { title: manifest.title };

export default function Page() {
  return <TasksScreen />;
}
