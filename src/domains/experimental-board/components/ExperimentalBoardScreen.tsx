'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { WorkspacePage } from '@/core/page/WorkspacePage';
import type { ContextLibrary } from '@/shared/types/context';
import { manifest } from '../manifest';
import { BOARD_THEME_KEY, BoardSession } from '../services/session';
import { Canvas } from './Canvas';
import { Library } from './Library';

export function ExperimentalBoardScreen({ library }: { library: ContextLibrary }) {
  return (
    <WorkspacePage title={manifest.title} description={manifest.description}>
      <Board library={library} />
    </WorkspacePage>
  );
}

function Board({ library }: { library: ContextLibrary }) {
  const [session] = useState(() => new BoardSession(library));
  useSyncExternalStore(session.subscribe, session.getVersion);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!session.active) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
        if ((event.target as Element).closest('input, textarea')) return;
        event.preventDefault();
        if (event.shiftKey) session.redo();
        else session.undo();
      } else if (event.key === 'Escape' && (session.modal || session.drawer || session.popover)) {
        session.set({ modal: null, drawer: null, popover: null });
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === BOARD_THEME_KEY && event.newValue) session.set({ themePref: event.newValue });
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('storage', onStorage);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('storage', onStorage);
    };
  }, [session]);

  const experiment = session.active;
  return experiment ? <Canvas key={experiment.id} session={session} exp={experiment} /> : <Library session={session} />;
}
