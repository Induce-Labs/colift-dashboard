'use client';

import { ExperimentalBoardScreen } from '@/domains/experimental-board';
import { companyKnowledgeLibrary } from '@/domains/memory';

/** Connects the board to Memory's knowledge; domains never import each other. */
export function Board() {
  return <ExperimentalBoardScreen library={companyKnowledgeLibrary} />;
}
