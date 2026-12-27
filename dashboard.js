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
const analytics = ['analytics', 'Analytics', '▥', 'Review traffic, conversions, and growth performance.'];
const [memory, ...workspaceFeatures] = features;
const routes = [...features, ...agents, overview, analytics];
const navigation = document.querySelector('#navigation');
const workspace = document.querySelector('#workspace');
const chat = document.querySelector('#chat');
const composer = document.querySelector('#composer');
const input = document.querySelector('#message');

function link([id, label, icon]) {
  return `<a class="nav-link" href="#${id}"><span class="nav-icon" aria-hidden="true">${icon}</span>${label}</a>`;
}

navigation.innerHTML = `<p class="nav-heading">Workspace</p>
  <div class="memory-group">${link(memory)}<div class="memory-links" role="group" aria-label="Memory pages">${link(overview)}</div></div>
  ${workspaceFeatures.map(link).join('')}
  <details open><summary>Agents</summary><div class="agent-links">${agents.map(link).join('')}</div></details>
  <div class="analytics-link">${link(analytics)}</div>`;

function overviewContent() {
  return `<section class="hero">
    <canvas aria-hidden="true"></canvas>
    <div class="hero-copy"><h2>Make your next<br>growth move.</h2>
      <p>Plan campaigns, run experiments, and keep your customer context close.</p>
      <a href="#memory">Open Memory <span aria-hidden="true">↗</span></a>
    </div>
  </section>
  <section class="shortcuts" aria-labelledby="shortcuts-title">
    <h2 id="shortcuts-title">Quick access</h2>
    <div class="tiles">${[features[1], features[2], features[4], features[5]].map(([id, label, icon, description]) =>
      `<a class="tile" href="#${id}"><span class="tile-icon" aria-hidden="true">${icon}</span><span class="tile-arrow" aria-hidden="true">↗</span><strong>${label}</strong><p>${description}</p></a>`
    ).join('')}</div>
  </section>`;
}

function drawMountains(canvas) {
  const width = 560;
  const height = 300;
  canvas.width = width * 2;
  canvas.height = height * 2;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  const peaks = [{ x: 325, y: 180, spread: 152 }, { x: 460, y: 125, spread: 110 }];
  peaks.forEach((peak, ridge) => {
    for (let x = 0; x < width; x += 3) {
      const distance = Math.abs(x - peak.x) / peak.spread;
      const rise = peak.y * Math.exp(-Math.pow(distance, 1.35));
      const top = 260 - rise + 5 * Math.sin(x / 21 + ridge);
      const gradient = ctx.createLinearGradient(x, top, x, 282);
      gradient.addColorStop(0, ridge ? '#b0ebd5' : '#edfff6');
      gradient.addColorStop(.25, '#71b99d66');
      gradient.addColorStop(1, '#71b99d00');
      ctx.strokeStyle = gradient;
      ctx.globalAlpha = Math.min(1, rise / 120);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, 282);
      ctx.stroke();
    }
  });
}

function renderWorkspace() {
  const route = routes.find(([id]) => location.hash === '#' + id) ?? overview;
  const [id, label, icon, description] = route;
  navigation.querySelectorAll('.nav-link').forEach(anchor => {
    if (anchor.hash === '#' + id) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  if (agents.includes(route)) navigation.querySelector('details').open = true;
  document.querySelector('#chat-context').textContent = label;
  const renderFeature = { calendar: renderCalendar, code: renderCodeAgent, 'experimental-board': renderExperimentalBoard, 'sketch-board': renderSketchBoard }[id];
  workspace.innerHTML = `<div class="breadcrumb">Workspace <span aria-hidden="true">/</span> ${id === 'overview' ? '<a href="#memory">Memory</a> <span aria-hidden="true">/</span>' : ''} <strong>${label}</strong></div>
    <div class="content ${renderFeature ? 'board-content' : ''}"><header class="page-header"><h1>${label}</h1><p>${description}</p></header>
    ${renderFeature ? '<div id="board"></div>' : id === 'overview' ? overviewContent() : `<section class="empty"><span class="tile-icon" aria-hidden="true">${icon}</span><h2>${label} preview</h2><p>Feature details will be added here.</p></section>`}</div>`;
  if (renderFeature) renderFeature(workspace.querySelector('#board'));
  const canvas = workspace.querySelector('canvas');
  if (canvas) drawMountains(canvas);
}

function resetChat() {
  chat.innerHTML = `<div class="chat-intro"><span class="chat-mark" aria-hidden="true">✦</span>
    <h2>How can I help?</h2><p>Start with a question or pick a prompt.</p>
    <div class="prompts">
      <button type="button">What should I work on next?</button>
      <button type="button">Help me plan an experiment</button>
      <button type="button">Summarize my customer context</button>
    </div></div>`;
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

chat.addEventListener('click', event => {
  const prompt = event.target.closest('.prompts button');
  if (!prompt) return;
  input.value = prompt.textContent;
  input.focus();
});

composer.addEventListener('submit', event => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  chat.querySelector('.chat-intro')?.remove();
  addMessage('You', value, 'message user-message');
  addMessage('Jarvis', 'This chat is a local preview. AI responses and workspace actions require a connection.', 'message');
  input.value = '';
  chat.scrollTop = chat.scrollHeight;
});

document.querySelector('#reset').addEventListener('click', resetChat);
window.addEventListener('hashchange', renderWorkspace);
renderWorkspace();
resetChat();
