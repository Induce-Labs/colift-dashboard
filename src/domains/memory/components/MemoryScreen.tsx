'use client';

import { WorkspacePage } from '@/core/page/WorkspacePage';
import { manifest } from '../manifest';
import { AddedItems } from './AddedItems';
import { Brain } from './Brain';
import { Collections } from './Collections';
import { CompanyKnowledge } from './CompanyKnowledge';
import { Connectors } from './Connectors';
import { MemoryHub } from './MemoryHub';
import { MemoryMcp } from './MemoryMcp';
import { MemoryNav } from './MemoryNav';

const pages = {
  'company-knowledge': ['Organize predefined onboarding knowledge and add custom company context in one place.', CompanyKnowledge],
  'added-items': ['Your recent saved items across links, quotes, folders, screenshots, and files.', AddedItems],
  collections: ['Browse your saved content library by format or create your own collections.', Collections],
  brain: ['Explore and connect your memory layer on an interactive visual mind map.', Brain],
  connectors: ['Connect Telegram, Google Drive, Notion, and other tools directly into Memory.', Connectors],
  mcp: ['Connect external AI clients to your coLift memory layer via Model Context Protocol.', MemoryMcp],
} as const;

export function MemoryScreen({ section }: { section?: string }) {
  const id = section as keyof typeof pages | undefined;
  const [description, Body] = id ? pages[id] : [manifest.description, MemoryHub];
  const title = manifest.sections?.find((item) => item.id === id)?.title ?? manifest.title;
  return (
    <WorkspacePage key={id ?? 'hub'} title={title} description={description} memory={Boolean(id)}>
      <MemoryNav active={id} />
      <Body />
    </WorkspacePage>
  );
}
