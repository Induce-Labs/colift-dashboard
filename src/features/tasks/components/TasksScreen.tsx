'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function TasksScreen() {
  return <PreviewPage id="tasks" title={manifest.title} description={manifest.description} />;
}
