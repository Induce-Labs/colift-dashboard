import { ExperimentalBoardScreen, manifest } from '@/domains/experimental-board';

export const metadata = { title: manifest.title };

export default function Page() {
  return <ExperimentalBoardScreen />;
}
