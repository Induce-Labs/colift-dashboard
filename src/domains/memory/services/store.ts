import { readJson } from '@/shared/lib/storage';
import * as data from '../constants/data';

export const KEYS = {
  knowledge: 'colift-company-knowledge',
  collections: 'colift-memory-collections',
  contexto: 'colift-memory-contexto',
  brain: 'colift-memory-brain',
  connectors: 'colift-memory-connectors',
  mcp: 'colift-memory-mcp',
} as const;

export const getKnowledge = () => readJson(KEYS.knowledge, data.DEFAULT_COMPANY_KNOWLEDGE);
export const getCollections = () => readJson(KEYS.collections, data.DEFAULT_COLLECTIONS);
export const getSavedItems = () => readJson(KEYS.contexto, data.DEFAULT_CONTEXTO_ITEMS);
export const getBrain = () => readJson(KEYS.brain, data.DEFAULT_BRAIN_GRAPH);
export const getConnectors = () => readJson(KEYS.connectors, data.DEFAULT_CONNECTORS);
export const getMcp = () => readJson(KEYS.mcp, data.DEFAULT_MCP_CONFIG);
