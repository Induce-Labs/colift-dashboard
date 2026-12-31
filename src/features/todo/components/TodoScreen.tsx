'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function TodoScreen() {
  return <PreviewPage id="to-do" title={manifest.title} description={manifest.description} />;
}
