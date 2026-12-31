'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function OutcomeScreen() {
  return <PreviewPage id="outcome" title={manifest.title} description={manifest.description} />;
}
