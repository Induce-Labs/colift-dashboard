import { readJson } from '@/shared/lib/storage';
import * as data from '../constants/data';
import type { LibraryView } from '../types';

export const KEYS = {
  knowledge: 'colift-company-knowledge',
  collections: 'colift-memory-collections',
  contexto: 'colift-memory-contexto',
  addedView: 'colift-memory-added-view',
  collectionsView: 'colift-memory-collections-view',
  brain: 'colift-memory-brain',
  connectors: 'colift-memory-connectors',
  mcp: 'colift-memory-mcp',
} as const;

export const getKnowledge = () => readJson(KEYS.knowledge, data.DEFAULT_COMPANY_KNOWLEDGE);
export const getCollections = () => readJson(KEYS.collections, data.DEFAULT_COLLECTIONS);
/** Sample folders saved in this browser before folders had contents get their sample files. */
export const getSavedItems = () =>
  readJson(KEYS.contexto, data.DEFAULT_CONTEXTO_ITEMS).map((item) => {
    const files = item.files ?? data.DEFAULT_CONTEXTO_ITEMS.find((sample) => sample.id === item.id)?.files;
    return files ? { ...item, files } : item;
  });
export const getAddedView = () => readJson<LibraryView>(KEYS.addedView, 'folder');
export const getCollectionsView = () => readJson<LibraryView>(KEYS.collectionsView, 'folder');
export const getBrain = () => readJson(KEYS.brain, data.DEFAULT_BRAIN_GRAPH);
export const getConnectors = () => readJson(KEYS.connectors, data.DEFAULT_CONNECTORS);
export const getMcp = () => readJson(KEYS.mcp, data.DEFAULT_MCP_CONFIG);
