import { readJson, writeJson } from '@/shared/lib/storage';
import type { ContextLibrary, ContextSlice } from '@/shared/types/context';
import { KEYS } from './store';

/** Company Knowledge, offered to other parts of the app through a shared contract. */
export const companyKnowledgeLibrary: ContextLibrary = {
  read: () => readJson<ContextSlice[] | null>(KEYS.knowledge, null),
  write: (list) => {
    writeJson(KEYS.knowledge, list);
  },
};
