import type { ModuleManifest } from '@/shared/types/domain';

export const manifest: ModuleManifest = {
  id: 'memory',
  title: 'Memory',
  description: 'Product, customer and source context, powered by Contexo.',
  href: '/memory',
  sections: [
    { id: 'company-knowledge', title: 'Company Knowledge' },
    { id: 'added-items', title: 'Added Items' },
    { id: 'collections', title: 'Collections' },
    { id: 'brain', title: 'Brain' },
    { id: 'connectors', title: 'Connectors' },
    { id: 'mcp', title: 'Memory MCP' },
  ],
};
