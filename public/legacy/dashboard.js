const features = [
  ['memory', 'Memory', '◈', 'Keep product information, customer context, and source material in one place.'],
  ['to-do', 'To-Do', '☑', 'See the next actions for your growth work.'],
  ['calendar', 'Calendar', '▦', 'See scheduled growth work across your workspace.'],
  ['tasks', 'Tasks', '≡', 'Track work and its progress.'],
  ['experimental-board', 'Experimental Board', '⌘', 'Map out growth experiments and connect their steps.'],
  ['sketch-board', 'Sketch Board', '✧', 'Develop image and video concepts.'],
];
const agents = [
  ['socials', 'Socials', '◎', 'Plan work for social channels.'],
  ['outcome', 'Outcome', '◉', 'Review growth outcomes.'],
  ['outbound', 'Outbound', '↗', 'Plan outbound outreach.'],
  ['seo', 'SEO', '⌕', 'Review search visibility and optimization opportunities.'],
  ['code', 'Code', '‹›', 'Work on technical improvements.'],
  ['ads', 'Ads', '◇', 'Plan and review paid campaigns.'],
];
const overview = ['overview', 'Overview', '▥', 'Your growth workspace at a glance.'];
const memoryPages = [
  ['company-knowledge', 'Company Knowledge', '◧', 'Organize predefined onboarding knowledge and add custom company context in one place.'],
  ['contexto', 'Added Items', '◷', 'Your recent saved items across links, quotes, folders, screenshots, and files.'],
  ['collections', 'Collections', '◫', 'Browse your saved content library by format or create your own collections.'],
  ['brain', 'Brain', '◎', 'Explore and connect your memory layer on an interactive visual mind map.'],
  ['connectors', 'Connectors', '☍', 'Connect Telegram, Google Drive, Notion, and other tools directly into Memory.'],
  ['memory-mcp', 'Memory MCP', '⌘', 'Connect external AI clients to your coLift memory layer via Model Context Protocol.'],
];
const analytics = ['analytics', 'Analytics', '▥', 'Review traffic, conversions, and growth performance.'];
const [memory, ...workspaceFeatures] = features;
const routes = [...features, ...memoryPages, ...agents, overview, analytics];

const agentAccentColors = {
  socials: '#a99af4',
  outcome: '#83ceac',
  outbound: '#85b6f9',
  seo: '#f2bc79',
  code: '#111111',
  ads: '#eca5c4',
};

const iconPaths = {
  overview: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
  memory: '<ellipse cx="8" cy="4" rx="5.5" ry="2"/><path d="M2.5 4v8c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2V4"/><path d="M2.5 8c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2"/>',
  'company-knowledge': '<path d="M3 3.2A1.2 1.2 0 0 1 4.2 2h7.6A1.2 1.2 0 0 1 13 3.2v9.6a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 12.8Z"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3.2"/>',
  contexto: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.2l2.2 1.4"/>',
  collections: '<path d="M2.5 4.5A1.5 1.5 0 0 1 4 3h2.4l1.3 1.5H12A1.5 1.5 0 0 1 13.5 6v5.5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5Z"/>',
  brain: '<circle cx="8" cy="8" r="1.9"/><circle cx="3.5" cy="4.2" r="1.3"/><circle cx="12.5" cy="4.2" r="1.3"/><circle cx="3.5" cy="12" r="1.3"/><circle cx="12.5" cy="12" r="1.3"/><path d="M6.6 6.8 4.6 5.1M9.4 6.8l2-1.7M6.6 9.2l-2 1.8M9.4 9.2l2 1.8"/>',
  connectors: '<path d="M6.4 9.6 9.6 6.4"/><path d="M4.8 11.2a2.2 2.2 0 0 1 0-3.1l1.4-1.4a2.2 2.2 0 0 1 3.1 0"/><path d="M11.2 4.8a2.2 2.2 0 0 1 0 3.1L9.8 9.3a2.2 2.2 0 0 1-3.1 0"/>',
  'memory-mcp': '<rect x="5" y="5" width="6" height="6" rx="1.2"/><path d="M6.5 2.5V5M9.5 2.5V5M6.5 11v2.5M9.5 11v2.5M2.5 6.5H5M2.5 9.5H5M11 6.5h2.5M11 9.5h2.5"/>',
  'to-do': '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5.5 8 1.7 1.7 3.3-3.4"/>',
  calendar: '<rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M5.5 2v2.5M10.5 2v2.5M2.5 7h11"/>',
  tasks: '<path d="M6.5 4.5h7M6.5 8h7M6.5 11.5h7M2.8 4.5h.7M2.8 8h.7M2.8 11.5h.7"/>',
  'experimental-board': '<circle cx="4.5" cy="4.5" r="1.75"/><circle cx="11.5" cy="4.5" r="1.75"/><circle cx="8" cy="11.5" r="1.75"/><path d="M6 5.5 7.2 9.8M10 5.5 8.8 9.8"/>',
  'sketch-board': '<path d="M8 2.2 9.3 5.7 12.8 7 9.3 8.3 8 11.8 6.7 8.3 3.2 7 6.7 5.7Z"/><path d="M12.5 11.2v2M11.5 12.2h2"/>',
  socials: '<circle cx="11.8" cy="3.8" r="1.7"/><circle cx="4.2" cy="8" r="1.7"/><circle cx="11.8" cy="12.2" r="1.7"/><path d="m5.7 7.1 4.6-2.4M5.7 8.9l4.6 2.4"/>',
  outcome: '<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2.7"/><circle cx="8" cy="8" r=".7" fill="currentColor"/>',
  outbound: '<path d="M13.5 2.5 7.5 8.5"/><path d="M13.5 2.5 9.6 13.5 7.5 8.5 2.5 6.4Z"/>',
  seo: '<circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  code: '<path d="M5.5 5 2.5 8l3 3M10.5 5l3 3-3 3M8.8 3.5l-1.6 9"/>',
  ads: '<path d="M8 2.2 13.5 8 8 13.8 2.5 8Z"/><path d="M8 5.4 10.6 8 8 10.6 5.4 8Z"/>',
  analytics: '<path d="M3 13V8.5M8 13V4.5M13 13V6.5"/>',
};

function navIcon(id) {
  const path = iconPaths[id] || iconPaths.overview;
  return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

const layout = document.querySelector('#app-layout');
const sidebar = document.querySelector('#sidebar-nav');
const sidebarBackdrop = document.querySelector('#sidebar-backdrop');
const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
const mobileJarvisBtn = document.querySelector('#mobile-jarvis-btn');
const sidebarCloseBtn = document.querySelector('#sidebar-close-btn');
const sidebarJarvisTrigger = document.querySelector('#sidebar-jarvis-trigger');
const navigation = document.querySelector('#navigation');
const workspace = document.querySelector('#workspace');
const jarvisPanel = document.querySelector('#jarvis-panel');
const jarvisBackdrop = document.querySelector('#jarvis-backdrop');
const jarvisCloseBtn = document.querySelector('#jarvis-close');
const chat = document.querySelector('#chat');
const promptChips = document.querySelector('#prompt-chips');
const composer = document.querySelector('#composer');
const input = document.querySelector('#message');

let activeRouteId = 'overview';
let currentCanvas = null;

function link([id, label]) {
  return `<a class="nav-link" href="#${id}"><span class="nav-icon" aria-hidden="true">${navIcon(id)}</span><span>${label}</span></a>`;
}

navigation.innerHTML = `<p class="nav-heading">Workspace</p>
  <div class="memory-group">${link(memory)}<div class="memory-links" role="group" aria-label="Memory pages">${link(overview)}${memoryPages.map(link).join('')}</div></div>
  ${workspaceFeatures.map(link).join('')}
  <details open><summary>Agents</summary><div class="agent-links">${agents.map(link).join('')}</div></details>
  <div class="analytics-link">${link(analytics)}</div>`;

function setSidebarOpen(open) {
  sidebar.classList.toggle('is-open', open);
  sidebarBackdrop.hidden = !open;
  mobileMenuBtn?.setAttribute('aria-expanded', String(open));
}

function setJarvisDrawerOpen(open) {
  if (activeRouteId === 'overview') {
    jarvisPanel.classList.remove('is-open');
    jarvisBackdrop.hidden = true;
    return;
  }
  jarvisPanel.classList.toggle('is-open', open);
  jarvisBackdrop.hidden = !open;
  mobileJarvisBtn?.setAttribute('aria-expanded', String(open));
  workspace.querySelector('[data-open-jarvis]')?.setAttribute('aria-expanded', String(open));
  if (open) {
    requestAnimationFrame(() => input.focus());
  }
}

function focusJarvis() {
  setSidebarOpen(false);
  if (activeRouteId === 'overview') {
    jarvisPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    input.focus();
  } else {
    setJarvisDrawerOpen(true);
  }
}

function overviewContent() {
  const quickAccessItems = [features[1], features[2], features[4], features[5]];
  return `<section class="overview-banner valley-banner-frame" aria-labelledby="shortcuts-title">
    <div class="valley-banner-inner">
      <div class="banner-left">
        <div class="banner-section-header">
          <span class="banner-sparkle" aria-hidden="true">✦</span>
          <h2 id="shortcuts-title">Quick access</h2>
        </div>
        <div class="banner-list">${quickAccessItems.map(([id, label, _icon, description], idx) =>
          `<a class="banner-step-card" href="#${id}">
            <span class="step-num" aria-hidden="true">${idx + 1}</span>
            <span class="step-body">
              <strong>${label}</strong>
              <span class="step-desc">${description}</span>
            </span>
            <span class="step-pill" aria-hidden="true">↗</span>
          </a>`
        ).join('')}</div>
      </div>
      <div class="banner-right" id="banner-jarvis-slot"></div>
    </div>
  </section>
  <section class="hero">
    <canvas aria-hidden="true"></canvas>
    <div class="hero-copy">
      <h2>Make your next<br>growth move.</h2>
      <p>Plan campaigns, run experiments, and keep your customer context close.</p>
      <a href="#memory">Open Memory <span aria-hidden="true">↗</span></a>
    </div>
  </section>
  <section class="section-block" aria-labelledby="agents-section-title">
    <div class="section-header">
      <h2 id="agents-section-title" class="section-title">Agents</h2>
      <a class="pill-btn" href="#analytics">Analytics <span aria-hidden="true">↗</span></a>
    </div>
    <div class="agent-cards-grid">${agents.map(([id, label, _icon, description]) =>
      `<a class="agent-card" href="#${id}">
        <div class="agent-card-top">
          <span class="agent-card-label">
            <span class="channel-dot" style="background:${agentAccentColors[id] || '#111111'}" aria-hidden="true"></span>
            <span class="nav-icon" aria-hidden="true">${navIcon(id)}</span>
          </span>
          <span class="agent-card-arrow" aria-hidden="true">↗</span>
        </div>
        <div>
          <strong>${label}</strong>
          <p>${description}</p>
        </div>
      </a>`
    ).join('')}</div>
  </section>`;
}

function drawMountains(canvas) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width || 960));
  const height = Math.max(168, Math.round(rect.height || 180));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const isNarrow = width < 520;
  const dark = document.documentElement.dataset.theme === 'dark';
  const wash = ctx.createLinearGradient(width * (isNarrow ? 0.35 : 0.25), 0, width, height);
  wash.addColorStop(0, dark ? 'rgba(15, 15, 17, 0)' : 'rgba(255, 255, 255, 0)');
  wash.addColorStop(0.6, dark ? 'rgba(62, 96, 128, 0.16)' : 'rgba(226, 238, 248, 0.26)');
  wash.addColorStop(1, dark ? 'rgba(62, 96, 128, 0.3)' : 'rgba(198, 220, 237, 0.46)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);

  const startX = Math.floor(width * (isNarrow ? 0.42 : 0.32));
  const peaks = isNarrow
    ? [
        { x: width * 0.78, y: height * 0.44, spread: width * 0.24, topColor: '#7ea9cc', midColor: 'rgba(142, 182, 212, 0.28)' },
        { x: width * 0.94, y: height * 0.36, spread: width * 0.18, topColor: '#5e91ba', midColor: 'rgba(142, 182, 212, 0.24)' },
      ]
    : [
        { x: width * 0.64, y: height * 0.68, spread: width * 0.19, topColor: '#5e91ba', midColor: 'rgba(126, 169, 204, 0.36)' },
        { x: width * 0.85, y: height * 0.54, spread: width * 0.15, topColor: '#4b7fa9', midColor: 'rgba(142, 182, 212, 0.32)' },
      ];

  peaks.forEach((peak, ridge) => {
    for (let x = startX; x <= width; x += 3) {
      const distance = Math.abs(x - peak.x) / peak.spread;
      const rise = peak.y * Math.exp(-Math.pow(distance, 1.38));
      const fadeIn = Math.min(1, Math.max(0, (x - startX) / (width * 0.22)));
      const top = height - 8 - rise + 3.5 * Math.sin(x / 24 + ridge);
      const gradient = ctx.createLinearGradient(x, top, x, height);
      gradient.addColorStop(0, peak.topColor);
      gradient.addColorStop(0.32, peak.midColor);
      gradient.addColorStop(1, 'rgba(198, 220, 237, 0)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = Math.min(isNarrow ? 0.6 : 0.85, (rise / (height * 0.52)) * fadeIn);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
  });
  ctx.globalAlpha = 1;
}

function renderWorkspace() {
  const activeHash = window.__coliftRouteHash || location.hash;
  const route = routes.find(([id]) => activeHash === '#' + id) ?? overview;
  const [id, label, _icon, description] = route;
  activeRouteId = id;

  // Preserve Jarvis DOM node & live chat history before re-rendering workspace
  if (jarvisPanel.parentElement !== layout) {
    layout.append(jarvisPanel);
  }
  setSidebarOpen(false);
  setJarvisDrawerOpen(false);

  navigation.querySelectorAll('.nav-link').forEach(anchor => {
    if (anchor.getAttribute('href') === '#' + id) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  if (agents.includes(route)) navigation.querySelector('details').open = true;
  document.querySelector('#chat-context').textContent = label;

  const renderFeature = {
    memory: renderMemoryHub,
    'company-knowledge': renderCompanyKnowledge,
    contexto: renderContexto,
    collections: renderCollections,
    brain: renderBrain,
    connectors: renderConnectors,
    'memory-mcp': renderMemoryMcp,
    seo: renderSeoAgent,
    calendar: renderCalendar,
    code: renderCodeAgent,
    'experimental-board': typeof renderExperimentalLayer === 'function' ? renderExperimentalLayer : renderExperimentalBoard,
    'sketch-board': renderSketchBoard,
  }[id];

  const isMemoryChild = id === 'overview' || memoryPages.some(([pageId]) => pageId === id);
  const jarvisButtonMarkup = id === 'overview'
    ? ''
    : `<button type="button" class="pill-btn pill-btn-dark" data-open-jarvis aria-controls="jarvis-panel" aria-expanded="false"><span aria-hidden="true">✦</span> Jarvis</button>`;

  workspace.innerHTML = `<div class="workspace-shell ${renderFeature ? 'board-content' : ''}">
    <div class="utility-strip">
      <div class="breadcrumb">Workspace <span aria-hidden="true">/</span> ${isMemoryChild ? '<a href="#memory">Memory</a> <span aria-hidden="true">/</span>' : ''} <strong>${label}</strong></div>
      <div class="utility-pills">
        <span class="status-pill"><span class="status-dot status-dot--dark" aria-hidden="true"></span>Local preview</span>
        <span class="status-pill"><span class="status-dot status-dot--red" aria-hidden="true"></span>AI connection pending</span>
        ${jarvisButtonMarkup}
      </div>
    </div>
    <header class="page-header"><h1>${label}</h1><p>${description}</p></header>
    ${renderFeature ? '<div id="board"></div>' : id === 'overview' ? overviewContent() : `<section class="empty"><span class="empty-thumb" aria-hidden="true">${navIcon(id)}</span><h2>${label} preview</h2><p>Feature details will be added here.</p></section>`}
  </div>`;

  if (id === 'overview') {
    const slot = workspace.querySelector('#banner-jarvis-slot');
    jarvisPanel.classList.remove('jarvis--drawer', 'is-open');
    jarvisPanel.classList.add('jarvis--embedded');
    slot.append(jarvisPanel);
  } else {
    jarvisPanel.classList.remove('jarvis--embedded');
    jarvisPanel.classList.add('jarvis--drawer');
    workspace.querySelector('[data-open-jarvis]')?.addEventListener('click', () => {
      setJarvisDrawerOpen(!jarvisPanel.classList.contains('is-open'));
    });
  }

  if (renderFeature) renderFeature(workspace.querySelector('#board'));
  currentCanvas = workspace.querySelector('.hero canvas');
  if (currentCanvas) {
    requestAnimationFrame(() => drawMountains(currentCanvas));
  }
}

function resetChat() {
  chat.innerHTML = `<div class="chat-intro">
    <h2>How can I help?</h2>
    <p>Start with a question or pick a prompt.</p>
  </div>`;
  promptChips.hidden = false;
  input.value = '';
}

function addMessage(label, value, className) {
  const message = document.createElement('div');
  message.className = className;
  const author = document.createElement('strong');
  author.textContent = label;
  const body = document.createElement('p');
  body.textContent = value;
  message.append(author, body);
  chat.append(message);
}

promptChips.addEventListener('click', event => {
  const prompt = event.target.closest('button');
  if (!prompt) return;
  input.value = prompt.textContent;
  input.focus();
});

input.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    composer.requestSubmit();
  }
});

composer.addEventListener('submit', event => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  chat.querySelector('.chat-intro')?.remove();
  promptChips.hidden = true;
  addMessage('You', value, 'message user-message');
  addMessage('Jarvis', 'This chat is a local preview. AI responses and workspace actions require a connection.', 'message');
  input.value = '';
  chat.scrollTop = chat.scrollHeight;
});

document.querySelector('#reset').addEventListener('click', resetChat);
mobileMenuBtn?.addEventListener('click', () => setSidebarOpen(!sidebar.classList.contains('is-open')));
sidebarCloseBtn?.addEventListener('click', () => setSidebarOpen(false));
sidebarBackdrop?.addEventListener('click', () => setSidebarOpen(false));
mobileJarvisBtn?.addEventListener('click', focusJarvis);
sidebarJarvisTrigger?.addEventListener('click', focusJarvis);
jarvisCloseBtn?.addEventListener('click', () => setJarvisDrawerOpen(false));
jarvisBackdrop?.addEventListener('click', () => setJarvisDrawerOpen(false));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    setSidebarOpen(false);
    setJarvisDrawerOpen(false);
  }
});

window.addEventListener('resize', () => {
  if (currentCanvas) drawMountains(currentCanvas);
});

window.addEventListener('themechange', () => {
  if (currentCanvas) drawMountains(currentCanvas);
});

window.addEventListener('hashchange', renderWorkspace);
renderWorkspace();
resetChat();
