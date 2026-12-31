'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/shared/lib/cn';
import { useAssistant } from './AssistantProvider';

const prompts = ['What should I work on next?', 'Help me plan an experiment', 'Summarize my customer context'];

/** "embedded" sits inside the Overview banner; "drawer" slides over other pages. */
export function JarvisPanel({ mode, context }: { mode: 'embedded' | 'drawer'; context: string }) {
  const { messages, draft, setDraft, send, reset, open, setOpen } = useAssistant();
  const chat = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const drawerOpen = mode === 'drawer' && open;

  useEffect(() => {
    if (chat.current) chat.current.scrollTop = chat.current.scrollHeight;
  }, [messages]);
  useEffect(() => {
    if (drawerOpen) requestAnimationFrame(() => input.current?.focus());
  }, [drawerOpen]);

  return (
    <aside className={cn('jarvis', mode === 'embedded' ? 'jarvis--embedded' : 'jarvis--drawer', drawerOpen && 'is-open')} id="jarvis-panel" aria-labelledby="jarvis-title">
      <header className="chat-header">
        <span className="chat-mark" aria-hidden="true">✦</span>
        <div className="chat-header-meta">
          <strong id="jarvis-title">Jarvis</strong>
          <small>Workspace assistant</small>
        </div>
        <div className="chat-header-actions">
          <button type="button" className="icon-button" title="New chat" aria-label="New chat" onClick={reset}>＋</button>
          <button type="button" className="icon-button jarvis-close-btn" title="Close Jarvis" aria-label="Close Jarvis" onClick={() => setOpen(false)}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          </button>
        </div>
      </header>
      <div ref={chat} className="chat-body" aria-live="polite">
        {messages.length === 0 ? (
          <div className="chat-intro">
            <h2>How can I help?</h2>
            <p>Start with a question or pick a prompt.</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={index} className={cn('message', message.author === 'You' && 'user-message')}>
              <strong>{message.author}</strong>
              <p>{message.text}</p>
            </div>
          ))
        )}
      </div>
      <div className="prompts" aria-label="Suggested prompts" hidden={messages.length > 0}>
        {prompts.map((prompt) => (
          <button key={prompt} type="button" onClick={() => { setDraft(prompt); input.current?.focus(); }}>{prompt}</button>
        ))}
      </div>
      <form id="composer" onSubmit={(event) => { event.preventDefault(); send(); }}>
        <label className="sr-only" htmlFor="message">Message Jarvis</label>
        <div className="composer-row">
          <textarea
            ref={input}
            id="message"
            rows={1}
            placeholder="Ask Jarvis anything…"
            required
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <div className="compose-footer">
            <span id="chat-context">{context}</span>
            <button type="submit" aria-label="Send message">↑</button>
          </div>
        </div>
      </form>
      <p className="preview-note">Local preview · AI connection pending</p>
    </aside>
  );
}
