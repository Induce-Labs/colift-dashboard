import { SketchboardScreen, manifest } from '@/domains/sketchboard';

export const metadata = { title: manifest.title };

export default function Page() {
  return <SketchboardScreen />;
}
