import { ModulePlaceholder } from '@/shared/components';
import { manifest } from '../manifest';

export function MemoryScreen({ section }: { section?: string }) {
  return <ModulePlaceholder manifest={manifest} section={section} />;
}
