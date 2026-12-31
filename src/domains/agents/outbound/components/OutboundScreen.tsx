'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function OutboundScreen() {
  return <PreviewPage id="outbound" title={manifest.title} description={manifest.description} />;
}
