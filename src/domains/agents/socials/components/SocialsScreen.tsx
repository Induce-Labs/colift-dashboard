'use client';

import { PreviewPage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';

export function SocialsScreen() {
  return <PreviewPage id="socials" title={manifest.title} description={manifest.description} />;
}
