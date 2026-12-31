import type { ModuleManifest } from '@/shared/types/domain';

export const manifest: ModuleManifest = {
  id: 'memory',
  title: 'Memory',
  description: 'Keep product information, customer context, and source material in one place.',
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
