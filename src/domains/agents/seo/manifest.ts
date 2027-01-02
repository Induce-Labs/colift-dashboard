import type { ModuleManifest } from '@/shared/types/domain';

export const manifest: ModuleManifest = {
  id: 'seo',
  title: 'SEO',
  description: 'Review search visibility and optimization opportunities.',
  href: '/agents/seo',
  sections: [
    { id: 'search-console', title: 'Search Console' },
    { id: 'rank-tracking', title: 'Rank Tracking' },
    { id: 'site-audit', title: 'Site Audit' },
    { id: 'keywords', title: 'Keywords' },
    { id: 'ai-visibility', title: 'AI Visibility' },
    { id: 'domain-overview', title: 'Domain Overview' },
    { id: 'backlinks', title: 'Backlinks' },
  ],
};
