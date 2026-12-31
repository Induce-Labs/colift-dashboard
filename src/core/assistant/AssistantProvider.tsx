'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

export interface ChatMessage {
  author: 'You' | 'Jarvis';
  text: string;
}

interface Assistant {
  messages: ChatMessage[];
  draft: string;
  setDraft: (value: string) => void;
  send: () => void;
  reset: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const Context = createContext<Assistant | null>(null);

/** Keeps the chat alive while pages change. */
export function AssistantProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      { author: 'You', text },
      { author: 'Jarvis', text: 'This chat is a local preview. AI responses and workspace actions require a connection.' },
    ]);
    setDraft('');
  };
  const reset = () => {
    setMessages([]);
    setDraft('');
  };

  return <Context.Provider value={{ messages, draft, setDraft, send, reset, open, setOpen }}>{children}</Context.Provider>;
}

export function useAssistant(): Assistant {
  const value = useContext(Context);
  if (!value) throw new Error('useAssistant needs AssistantProvider');
  return value;
}
