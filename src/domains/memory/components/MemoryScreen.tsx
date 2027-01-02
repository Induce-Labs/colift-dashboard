'use client';

import { WorkspacePage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';
import { AddedItems } from './AddedItems';
import { Brain } from './Brain';
import { Collections } from './Collections';
import { CompanyKnowledge } from './CompanyKnowledge';
import { Connectors } from './Connectors';
import { LiveAddedItems } from './LiveAddedItems';
import { LiveApps } from './LiveApps';
import { LiveCollections } from './LiveCollections';
import { MemoryHub } from './MemoryHub';
import { MemoryMcp } from './MemoryMcp';

const pages = {
  'company-knowledge': ['Organize predefined onboarding knowledge and add custom company context in one place.', CompanyKnowledge],
  'added-items': [undefined, AddedItems],
  collections: [undefined, Collections],
  brain: ['Explore and connect your memory layer on an interactive visual mind map.', Brain],
  connectors: [undefined, Connectors],
  mcp: [undefined, MemoryMcp],
} as const;

// The sections backed by Contexo when it is configured. The rest keep their sample data.
const livePages = { 'added-items': LiveAddedItems, collections: LiveCollections, mcp: LiveApps };

/** `live` carries the MCP server's address when Memory is connected to Contexo. */
export function MemoryScreen({ section, mcpUrl }: { section?: string; mcpUrl?: string }) {
  const id = section as keyof typeof pages | undefined;
  const [description, Body] = id ? pages[id] : [manifest.description, MemoryHub];
  const title = manifest.sections?.find((item) => item.id === id)?.title ?? manifest.title;
  return (
    <WorkspacePage key={id ?? 'hub'} title={title} description={description} parent={id && manifest}>
      {mcpUrl && id && id in livePages ? <Live id={id as keyof typeof livePages} mcpUrl={mcpUrl} /> : <Body />}
    </WorkspacePage>
  );
}

function Live({ id, mcpUrl }: { id: keyof typeof livePages; mcpUrl: string }) {
  const Page = livePages[id];
  return <Page mcpUrl={mcpUrl} />;
}
