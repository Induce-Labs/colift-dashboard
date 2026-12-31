'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function AdsScreen() {
  return <PreviewPage id="ads" title={manifest.title} description={manifest.description} />;
}
