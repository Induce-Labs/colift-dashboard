import type { ModuleManifest } from '../types/domain';
import { PageHeader } from './PageHeader';
import { EmptyState } from './States';

/** Stand-in screen. A module replaces its use of this with its own UI. */
export function ModulePlaceholder({ manifest, section }: { manifest: ModuleManifest; section?: string }) {
  const title = manifest.sections?.find((item) => item.id === section)?.title ?? manifest.title;
  return (
    <>
      <PageHeader title={title} description={manifest.description} />
      <EmptyState title="Not built yet" description="This module is ready for development." />
    </>
  );
}
