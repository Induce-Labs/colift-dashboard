// Static page shell. The scripts in public/legacy fill it in and update it.
export const shellMarkup = `
<div class="layout" id="app-layout">
  <header class="mobile-topbar" aria-label="Mobile navigation">
    <a class="mobile-brand" href="#overview" aria-label="coLift Overview">
      <img src="/brand/colift-logo-dark.png" alt="coLift" class="brand-logo" width="80" height="22">
    </a>
    <div class="mobile-topbar-actions">
      <button type="button" id="mobile-jarvis-btn" class="pill-btn pill-btn-dark" aria-controls="jarvis-panel" aria-expanded="false">
        <span aria-hidden="true">✦</span> Jarvis
      </button>
      <button type="button" class="icon-button theme-toggle" data-theme-toggle aria-label="Switch to dark mode"><svg class="icon-moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z"/></svg><svg class="icon-sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="2.8"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"/></svg></button>
      <button type="button" id="mobile-menu-btn" class="icon-button mobile-menu-btn" aria-label="Toggle navigation menu" aria-controls="sidebar-nav" aria-expanded="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/></svg>
      </button>
    </div>
  </header>

  <div class="sidebar-backdrop" id="sidebar-backdrop" hidden></div>

  <aside class="sidebar" id="sidebar-nav">
    <div class="sidebar-top">
      <a class="brand" href="#overview" aria-label="coLift Overview">
        <img src="/brand/colift-logo-dark.png" alt="coLift" class="brand-logo" width="80" height="22">
      </a>
      <button type="button" class="icon-button theme-toggle" data-theme-toggle aria-label="Switch to dark mode"><svg class="icon-moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z"/></svg><svg class="icon-sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="2.8"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"/></svg></button>
      <button type="button" class="icon-button sidebar-close-btn" id="sidebar-close-btn" aria-label="Close navigation menu">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>
      </button>
    </div>
    <nav id="navigation" aria-label="Workspace navigation"></nav>
    <div class="sidebar-footer">
      <button type="button" class="sidebar-pinned-card" id="sidebar-jarvis-trigger">
        <span class="valley-goal-thumb" aria-hidden="true"></span>
        <span class="pinned-card-copy">
          <strong>Jarvis</strong>
          <small>Workspace assistant</small>
        </span>
        <span class="pinned-card-arrow" aria-hidden="true">↗</span>
      </button>
    </div>
  </aside>

  <main id="workspace"></main>

  <div class="jarvis-backdrop" id="jarvis-backdrop" hidden></div>

  <aside class="jarvis" id="jarvis-panel" aria-labelledby="jarvis-title">
    <header class="chat-header">
      <span class="chat-mark" aria-hidden="true">✦</span>
      <div class="chat-header-meta">
        <strong id="jarvis-title">Jarvis</strong>
        <small>Workspace assistant</small>
      </div>
      <div class="chat-header-actions">
        <button id="reset" type="button" class="icon-button" title="New chat" aria-label="New chat">＋</button>
        <button id="jarvis-close" type="button" class="icon-button jarvis-close-btn" title="Close Jarvis" aria-label="Close Jarvis">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
    </header>
    <div id="chat" class="chat-body" aria-live="polite"></div>
    <div id="prompt-chips" class="prompts" aria-label="Suggested prompts">
      <button type="button">What should I work on next?</button>
      <button type="button">Help me plan an experiment</button>
      <button type="button">Summarize my customer context</button>
    </div>
    <form id="composer">
      <label class="sr-only" for="message">Message Jarvis</label>
      <div class="composer-row">
        <textarea id="message" rows="1" placeholder="Ask Jarvis anything…" required></textarea>
        <div class="compose-footer">
          <span id="chat-context"></span>
          <button type="submit" aria-label="Send message">↑</button>
        </div>
      </div>
    </form>
    <p class="preview-note">Local preview · AI connection pending</p>
  </aside>
</div>
`;
