'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function AnalyticsScreen() {
  return <PreviewPage id="analytics" title={manifest.title} description={manifest.description} />;
}
