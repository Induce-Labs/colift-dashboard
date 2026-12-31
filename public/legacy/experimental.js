/* ================================================================
   CoLift — Experimental Layer Interactive UI
   OverviewView + Infinite CanvasWorkspace + 10 Custom Node Types
   + 7-Stage Jarvis Runner + Minimap + Drawers & Modals
   ================================================================ */

const EXP_ICONS = {
  back: '<path d="M10 3.5 5.5 8l4.5 4.5"/>',
  plus: '<path d="M8 3.2v9.6M3.2 8h9.6"/>',
  cursor: '<path d="m3.5 2.5 3.6 10.5 1.8-3.8 3.8-1.8Z"/>',
  hand: '<path d="M5.5 8V3.8a1 1 0 1 1 2 0V7M7.5 7V3a1 1 0 1 1 2 0v4M9.5 7V4.2a1 1 0 1 1 2 0v5.1a4 4 0 0 1-4 4h-1a3.5 3.5 0 0 1-3.2-2.1L2.5 8.8a1 1 0 0 1 1.7-1L5.5 9"/>',
  context: '<ellipse cx="8" cy="4" rx="5" ry="1.8"/><path d="M3 4v8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V4"/><path d="M3 8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8"/>',
  social: '<circle cx="11.8" cy="3.8" r="1.6"/><circle cx="4.2" cy="8" r="1.6"/><circle cx="11.8" cy="12.2" r="1.6"/><path d="m5.6 7.1 4.8-2.4M5.6 8.9l4.8 2.4"/>',
  web: '<circle cx="8" cy="8" r="5.5"/><path d="M2.5 8h11M8 2.5a8 8 0 0 1 0 11M8 2.5a8 8 0 0 0 0 11"/>',
  file: '<path d="M4.5 2.2h4.6L12.5 5.6v8.2a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V3.2a1 1 0 0 1 1-1Z"/><path d="M9 2.2v3.5h3.5"/>',
  note: '<rect x="3" y="2.5" width="10" height="11" rx="1.6"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/>',
  mic: '<rect x="6" y="2.2" width="4" height="6.8" rx="2"/><path d="M3.8 7.8a4.2 4.2 0 0 0 8.4 0M8 12v2.2M5.8 14.2h4.4"/>',
  jarvis: '<path d="M8 2 9.5 6.1 13.6 7.6 9.5 9.1 8 13.2 6.5 9.1 2.4 7.6 6.5 6.1Z"/>',
  plugin: '<path d="M6.4 9.6 9.6 6.4"/><path d="M4.8 11.2a2.2 2.2 0 0 1 0-3.1l1.4-1.4a2.2 2.2 0 0 1 3.1 0"/><path d="M11.2 4.8a2.2 2.2 0 0 1 0 3.1L9.8 9.3a2.2 2.2 0 0 1-3.1 0"/>',
  group: '<rect x="2.5" y="2.5" width="11" height="11" rx="2" stroke-dasharray="2.5 2"/>',
  output: '<rect x="2.8" y="2.8" width="10.4" height="10.4" rx="1.8"/><path d="M5.5 6.2h5M5.5 9h5M5.5 11.2h2.8"/>',
  undo: '<path d="M4 7h6.2a2.8 2.8 0 0 1 0 5.6H8"/><path d="M6.5 4.5 4 7l2.5 2.5"/>',
  redo: '<path d="M12 7H5.8a2.8 2.8 0 0 0 0 5.6H8"/><path d="M9.5 4.5 12 7 9.5 9.5"/>',
  history: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.2l2.1 1.4"/>',
  share: '<circle cx="11.5" cy="3.8" r="1.5"/><circle cx="4.5" cy="8" r="1.5"/><circle cx="11.5" cy="12.2" r="1.5"/><path d="m5.8 7.2 4.4-2.5M5.8 8.8l4.4 2.5"/>',
  export: '<path d="M8 10V2.8M5.2 5.4 8 2.6l2.8 2.8M3 10.5v2a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2"/>',
  sun: '<circle cx="8" cy="8" r="2.8"/><path d="M8 2v1.4M8 12.6V14M2 8h1.4M12.6 8H14M3.8 3.8l1 1M11.2 11.2l1 1M12.2 3.8l-1 1M4.8 11.2l-1 1"/>',
  moon: '<path d="M12.5 10.2A5 5 0 0 1 5.8 3.5a5.3 5.3 0 1 0 6.7 6.7Z"/>',
  play: '<path d="M5 3.5 12.5 8 5 12.5Z" fill="currentColor" stroke="none"/>',
  fit: '<path d="M2.5 6V3.5A1 1 0 0 1 3.5 2.5H6M10 2.5h2.5a1 1 0 0 1 1 1V6M13.5 10v2.5a1 1 0 0 1-1 1H10M6 13.5H3.5a1 1 0 0 1-1-1V10"/>',
  map: '<path d="M2.5 4 6 2.8l4 1.4 3.5-1.2v9L10 13.2 6 11.8 2.5 13Z"/><path d="M6 2.8v9M10 4.2v9"/>',
};

function expIcon(name) {
  return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EXP_ICONS[name] || EXP_ICONS.plus}</svg>`;
}

function expEsc(v) {
  return typeof escapeHtml === 'function'
    ? escapeHtml(v)
    : String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function resolveExpTheme(pref) {
  if (pref === 'dark' || pref === 'light') return pref;
  const globalTheme = document.documentElement.dataset.theme;
  if (globalTheme === 'dark' || globalTheme === 'light') return globalTheme;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function renderExperimentalLayer(root) {
  let store = loadExpStore();
  let filterTab = 'all';
  let searchQuery = '';
  let themePref = expStorageGet(EXP_THEME_KEY) || '';

  // Canvas session state
  let mode = 'select'; // 'select' | 'pan'
  let activePopover = null;
  let selectedNodeIds = new Set();
  let selectedEdgeId = null;
  let showMinimap = true;
  let activeDrawer = null; // null | 'hypothesis'
  let drawerTab = 'hypothesis'; // 'hypothesis' | 'versions'
  let activeModal = null; // null | 'share' | 'export' | 'templates' | { type: 'jarvis', nodeId }
  let sharePermission = 'Editor';
  let autosaveState = 'saved';
  let toastMsg = '';
  let toastTimer = null;

  // Undo / Redo (30-step stack per active experiment)
  let undoStack = [];
  let redoStack = [];

  // Active execution visual highlights
  let runningJarvisId = null;
  let readingNodeIds = new Set();
  let flowingEdgeIds = new Set();
  let revealedOutputId = null;
  let editingTitleNodeId = null;
  let editingOutputNodeId = null;
  let recordingVoiceNodeId = null;
  let speechRec = null;

  // Cleanup listeners when user navigates away from #experimental-board
  const abortCtrl = new AbortController();
  const { signal } = abortCtrl;
  const workspaceShell = root.closest('.workspace-shell');

  function getActiveExp() {
    return store.experiments.find(e => e.id === store.activeExperimentId) || null;
  }

  function showToast(msg) {
    toastMsg = msg;
    clearTimeout(toastTimer);
    const existing = root.querySelector('.exp-toast');
    if (existing) existing.textContent = msg;
    else {
      const target = root.querySelector('.exp-workspace') || root;
      const el = document.createElement('div');
      el.className = 'exp-toast';
      el.setAttribute('role', 'status');
      el.textContent = msg;
      target.append(el);
    }
    toastTimer = setTimeout(() => {
      toastMsg = '';
      root.querySelector('.exp-toast')?.remove();
    }, 2600);
  }

  function commitChange(exp, { recordUndo = true } = {}) {
    if (recordUndo && exp) {
      undoStack.push(JSON.stringify({ nodes: exp.nodes, edges: exp.edges, metadata: exp.metadata, name: exp.name }));
      if (undoStack.length > 30) undoStack.shift();
      redoStack = [];
    }
    if (exp) {
      exp.updatedAt = Date.now();
      exp.updatedLabel = 'Today · ' + expTimeNow();
    }
    autosaveState = 'saving';
    saveExpStore(store);
    setTimeout(() => {
      autosaveState = 'saved';
      const el = root.querySelector('.exp-autosave');
      if (el && exp) {
        el.classList.remove('is-saving');
        el.innerHTML = `<span class="exp-autosave-dot"></span>Autosaved · ${expTimeNow()}`;
      }
    }, 240);
  }

  function pushUndoBeforeMutate(exp) {
    if (!exp) return;
    undoStack.push(JSON.stringify({ nodes: exp.nodes, edges: exp.edges, metadata: exp.metadata, name: exp.name }));
    if (undoStack.length > 30) undoStack.shift();
    redoStack = [];
  }

  function performUndo() {
    const exp = getActiveExp();
    if (!exp || !undoStack.length) return;
    redoStack.push(JSON.stringify({ nodes: exp.nodes, edges: exp.edges, metadata: exp.metadata, name: exp.name }));
    const prev = JSON.parse(undoStack.pop());
    exp.nodes = prev.nodes;
    exp.edges = prev.edges;
    exp.metadata = prev.metadata;
    exp.name = prev.name;
    saveExpStore(store);
    showToast('Undid last change');
    render();
  }

  function performRedo() {
    const exp = getActiveExp();
    if (!exp || !redoStack.length) return;
    undoStack.push(JSON.stringify({ nodes: exp.nodes, edges: exp.edges, metadata: exp.metadata, name: exp.name }));
    const next = JSON.parse(redoStack.pop());
    exp.nodes = next.nodes;
    exp.edges = next.edges;
    exp.metadata = next.metadata;
    exp.name = next.name;
    saveExpStore(store);
    showToast('Redid change');
    render();
  }

  function openExperiment(expId) {
    store.activeExperimentId = expId;
    undoStack = [];
    redoStack = [];
    selectedNodeIds.clear();
    selectedEdgeId = null;
    activePopover = null;
    activeDrawer = null;
    activeModal = null;
    saveExpStore(store);
    render();
    requestAnimationFrame(() => fitToScreen());
  }

  function fitToScreen() {
    const exp = getActiveExp();
    const vp = root.querySelector('.exp-viewport');
    if (!exp || !vp) return;
    if (!exp.nodes.length) {
      exp.viewport = { x: 0, y: 0, zoom: 1 };
      applyViewportTransform();
      return;
    }
    const rect = vp.getBoundingClientRect();
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of exp.nodes) {
      const w = n.width || 280;
      const h = n.height || (n.type === 'jarvisNode' ? 245 : n.type === 'outputNode' ? 260 : 175);
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + w);
      maxY = Math.max(maxY, n.y + h);
    }
    const padL = 82, padR = 46, padY = 44;
    const availW = Math.max(300, rect.width - padL - padR);
    const availH = Math.max(260, rect.height - padY * 2);
    const graphW = Math.max(260, maxX - minX);
    const graphH = Math.max(180, maxY - minY);
    const zoom = Math.min(1.1, Math.max(0.28, Math.min(availW / graphW, availH / graphH)));
    exp.viewport = {
      zoom: +zoom.toFixed(2),
      x: Math.round(padL + (availW - graphW * zoom) / 2 - minX * zoom),
      y: Math.round(padY + (availH - graphH * zoom) / 2 - minY * zoom),
    };
    saveExpStore(store);
    applyViewportTransform();
  }

  function applyViewportTransform() {
    const exp = getActiveExp();
    const stage = root.querySelector('.exp-stage');
    const zoomLabel = root.querySelector('[data-zoom-readout]');
    if (!exp || !stage) return;
    stage.style.transform = `translate(${exp.viewport.x}px, ${exp.viewport.y}px) scale(${exp.viewport.zoom})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(exp.viewport.zoom * 100)}%`;
    renderMinimap();
  }

  function nodeDims(node) {
    const el = root.querySelector(`.exp-node[data-node-id="${CSS.escape(node.id)}"]`);
    const w = node.width || (el ? el.offsetWidth : 280);
    const h = node.height || (el ? el.offsetHeight : (node.type === 'jarvisNode' ? 245 : 170));
    return { w, h };
  }

  function bezierPath(x1, y1, x2, y2) {
    const dx = Math.max(60, Math.abs(x2 - x1) * 0.45);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  }

  function renderEdgesLayer() {
    const exp = getActiveExp();
    const svg = root.querySelector('.exp-edges-svg');
    const stage = root.querySelector('.exp-stage');
    if (!exp || !svg || !stage) return;
    stage.querySelectorAll('.exp-edge-delete-pill').forEach(el => el.remove());

    const byId = Object.fromEntries(exp.nodes.map(n => [n.id, n]));
    const markup = exp.edges.map(edge => {
      const a = byId[edge.source];
      const b = byId[edge.target];
      if (!a || !b) return '';
      const da = nodeDims(a);
      const db = nodeDims(b);
      const x1 = a.x + da.w;
      const y1 = a.y + da.h / 2;
      const x2 = b.x;
      const y2 = b.y + db.h / 2;
      const d = bezierPath(x1, y1, x2, y2);
      const isSelected = selectedEdgeId === edge.id;
      const isFlowing = flowingEdgeIds.has(edge.id);

      if (isSelected) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'exp-edge-delete-pill';
        pill.style.left = `${(x1 + x2) / 2}px`;
        pill.style.top = `${(y1 + y2) / 2}px`;
        pill.textContent = '× Disconnect';
        pill.addEventListener('click', ev => {
          ev.stopPropagation();
          pushUndoBeforeMutate(exp);
          exp.edges = exp.edges.filter(e => e.id !== edge.id);
          selectedEdgeId = null;
          commitChange(exp, { recordUndo: false });
          render();
        });
        stage.append(pill);
      }

      const flowDots = isFlowing
        ? `<circle r="3.6" fill="#5e91ba"><animateMotion dur="0.95s" repeatCount="indefinite" path="${d}"/></circle>
           <circle r="3.2" fill="#85b6f9"><animateMotion dur="0.95s" begin="0.47s" repeatCount="indefinite" path="${d}"/></circle>`
        : '';

      return `<g class="exp-edge-group ${isSelected ? 'is-selected' : ''} ${isFlowing ? 'is-flowing' : ''}" data-edge-id="${expEsc(edge.id)}">
        <path class="exp-edge-hit" d="${d}"/>
        <path class="exp-edge-path" d="${d}"/>
        ${flowDots}
      </g>`;
    }).join('');

    svg.innerHTML = markup;
    svg.querySelectorAll('.exp-edge-group').forEach(g => {
      g.addEventListener('click', ev => {
        ev.stopPropagation();
        selectedEdgeId = selectedEdgeId === g.dataset.edgeId ? null : g.dataset.edgeId;
        selectedNodeIds.clear();
        renderEdgesLayer();
      });
    });
  }

  function renderMinimap() {
    const exp = getActiveExp();
    const mapEl = root.querySelector('.exp-minimap');
    const vp = root.querySelector('.exp-viewport');
    if (!exp || !mapEl || !vp || mapEl.hidden) return;
    const nodes = exp.nodes;
    if (!nodes.length) {
      mapEl.innerHTML = `<svg viewBox="0 0 186 116"></svg>`;
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of nodes) {
      const { w, h } = nodeDims(n);
      minX = Math.min(minX, n.x - 100);
      minY = Math.min(minY, n.y - 100);
      maxX = Math.max(maxX, n.x + w + 100);
      maxY = Math.max(maxY, n.y + h + 100);
    }
    const spanW = Math.max(600, maxX - minX);
    const spanH = Math.max(380, maxY - minY);
    const scale = Math.min(186 / spanW, 116 / spanH);
    const ox = (186 - spanW * scale) / 2 - minX * scale;
    const oy = (116 - spanH * scale) / 2 - minY * scale;

    const rects = nodes.map(n => {
      const { w, h } = nodeDims(n);
      const fill = n.type === 'experimentGroupNode' ? 'none'
        : n.type === 'jarvisNode' ? '#111111'
        : n.type === 'outputNode' ? '#5e91ba'
        : '#a1a1aa';
      const stroke = n.type === 'experimentGroupNode' ? '#94a3b8' : 'none';
      return `<rect x="${(n.x * scale + ox).toFixed(1)}" y="${(n.y * scale + oy).toFixed(1)}" width="${Math.max(5, w * scale).toFixed(1)}" height="${Math.max(4, h * scale).toFixed(1)}" rx="2" fill="${fill}" stroke="${stroke}" stroke-dasharray="${stroke !== 'none' ? '2 2' : ''}" opacity="0.82"/>`;
    }).join('');

    const vr = vp.getBoundingClientRect();
    const vx = (-exp.viewport.x / exp.viewport.zoom) * scale + ox;
    const vy = (-exp.viewport.y / exp.viewport.zoom) * scale + oy;
    const vw = (vr.width / exp.viewport.zoom) * scale;
    const vh = (vr.height / exp.viewport.zoom) * scale;

    mapEl.innerHTML = `<svg viewBox="0 0 186 116">
      ${rects}
      <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${Math.max(12, vw).toFixed(1)}" height="${Math.max(8, vh).toFixed(1)}" fill="rgba(94,145,186,0.12)" stroke="#5e91ba" stroke-width="1.2" rx="2"/>
    </svg>`;

    mapEl.onclick = ev => {
      const mr = mapEl.getBoundingClientRect();
      const mx = ev.clientX - mr.left;
      const my = ev.clientY - mr.top;
      const worldX = (mx - ox) / scale;
      const worldY = (my - oy) / scale;
      exp.viewport.x = Math.round(vr.width / 2 - worldX * exp.viewport.zoom);
      exp.viewport.y = Math.round(vr.height / 2 - worldY * exp.viewport.zoom);
      applyViewportTransform();
    };
  }

  /* ================================================================
     OVERVIEW VIEW
     ================================================================ */

  function schematicSvg(exp) {
    if (!exp.nodes.length) {
      return `<svg viewBox="0 0 280 112" aria-hidden="true"><rect x="92" y="34" width="96" height="44" rx="8" fill="#ffffff" stroke="#d4d4d8" stroke-dasharray="3 3"/><text x="140" y="60" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">Blank canvas</text></svg>`;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of exp.nodes) {
      const w = n.width || 270, h = n.height || 170;
      minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + w); maxY = Math.max(maxY, n.y + h);
    }
    const spanW = Math.max(300, maxX - minX);
    const spanH = Math.max(180, maxY - minY);
    const s = Math.min(248 / spanW, 86 / spanH);
    const ox = (280 - spanW * s) / 2 - minX * s;
    const oy = (112 - spanH * s) / 2 - minY * s;
    const byId = Object.fromEntries(exp.nodes.map(n => [n.id, n]));

    const edgesMarkup = exp.edges.map(e => {
      const a = byId[e.source], b = byId[e.target];
      if (!a || !b) return '';
      const x1 = (a.x + (a.width || 270)) * s + ox;
      const y1 = (a.y + (a.height || 170) / 2) * s + oy;
      const x2 = b.x * s + ox;
      const y2 = (b.y + (b.height || 170) / 2) * s + oy;
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} C${((x1 + x2) / 2).toFixed(1)} ${y1.toFixed(1)}, ${((x1 + x2) / 2).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#c0c0c0" stroke-width="1.2"/>`;
    }).join('');

    const nodesMarkup = exp.nodes.map(n => {
      const w = Math.max(14, (n.width || 270) * s);
      const h = Math.max(10, (n.height || 170) * s);
      const x = n.x * s + ox;
      const y = n.y * s + oy;
      if (n.type === 'experimentGroupNode') {
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="5" fill="rgba(94,145,186,0.06)" stroke="#94a3b8" stroke-dasharray="3 2"/>`;
      }
      const fill = n.type === 'jarvisNode' ? '#111111' : n.type === 'outputNode' ? '#eff6ff' : '#ffffff';
      const stroke = n.type === 'jarvisNode' ? '#111111' : n.type === 'outputNode' ? '#93c5fd' : '#d4d4d8';
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
    }).join('');

    return `<svg viewBox="0 0 280 112" aria-hidden="true">${edgesMarkup}${nodesMarkup}</svg>`;
  }

  function renderOverview() {
    workspaceShell?.classList.remove('exp-canvas-active');
    const q = searchQuery.trim().toLowerCase();
    let list = [...store.experiments].sort((a, b) => b.updatedAt - a.updatedAt);
    if (filterTab === 'recent') list = list.slice(0, 4);
    if (filterTab === 'saved') list = list.filter(e => e.starred);
    if (q) {
      list = list.filter(e => [e.name, e.description, e.category].join(' ').toLowerCase().includes(q));
    }

    const overviewTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    root.innerHTML = `<div class="exp-app exp-overview" data-exp-theme="${overviewTheme}">
      <section class="exp-hero-bar">
        <div>
          <span class="exp-hero-tagline">✦ CoLift Experimental Layer</span>
          <h2>Bring any context. Connect intelligence. Experiment without limits.</h2>
          <p>Combine selective CoLift Context, market signals, plugins, and independent Jarvis agents on an infinite node canvas.</p>
          <span class="exp-flow-pill">Context → Intelligence → Agentic Execution → Output → Iteration</span>
        </div>
        <div class="mem-actions">
          <button type="button" class="exp-btn exp-btn-primary" data-create-blank>${expIcon('plus')}<span>Create New Experiment</span></button>
        </div>
      </section>

      <section aria-labelledby="exp-tpl-heading">
        <div class="exp-section-head">
          <h3 id="exp-tpl-heading">Experiment Templates</h3>
          <small>1-click starter graphs — 100% editable once opened</small>
        </div>
        <div class="exp-templates-grid">
          ${EXP_TEMPLATES.map(tpl => `
            <button type="button" class="exp-template-card" data-launch-tpl="${tpl.id}">
              <div>
                <div class="exp-template-top">
                  <span class="exp-template-cat">${tpl.category}</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <strong>${tpl.name}</strong>
                <p>${tpl.summary}</p>
              </div>
              <div class="exp-template-foot">
                <span>${tpl.nodeCount ? `${tpl.nodeCount} prewired nodes` : 'Empty onboarding canvas'}</span>
                <span>Launch</span>
              </div>
            </button>
          `).join('')}
        </div>
      </section>

      <section aria-labelledby="exp-lib-heading">
        <div class="exp-library-bar" style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <h3 id="exp-lib-heading" style="font-size:14px;font-weight:600;letter-spacing:-0.015em">Experiment Library</h3>
            <div class="seo-subtabs" role="tablist">
              ${[['all', 'All'], ['recent', 'Recent'], ['saved', 'Saved']].map(([id, label]) =>
                `<button type="button" class="seo-subtab" data-exp-filter="${id}" aria-selected="${String(filterTab === id)}">${label}</button>`
              ).join('')}
            </div>
          </div>
          <div class="mem-search-wrap" style="max-width:300px">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.6 10.6 2.9 2.9"/></svg>
            <input type="search" class="mem-search" data-exp-search placeholder="Search experiments…" value="${expEsc(searchQuery)}">
          </div>
        </div>

        <div class="exp-cards-grid">
          ${list.length ? list.map(exp => {
            const nodeCount = exp.nodes.filter(n => n.type !== 'experimentGroupNode').length;
            const jarvisCount = exp.nodes.filter(n => n.type === 'jarvisNode').length;
            const outputCount = exp.nodes.filter(n => n.type === 'outputNode').length;
            return `<article class="exp-card">
              <div class="exp-schematic" data-open-exp="${expEsc(exp.id)}" title="Open ${expEsc(exp.name)}">
                ${schematicSvg(exp)}
                <button type="button" class="exp-card-star ${exp.starred ? 'is-starred' : ''}" data-star-exp="${expEsc(exp.id)}" aria-label="Save experiment">${exp.starred ? '★' : '☆'}</button>
              </div>
              <div class="exp-card-body">
                <div class="exp-card-title-row">
                  <a class="exp-card-title" data-open-exp="${expEsc(exp.id)}">${expEsc(exp.name)}</a>
                  <span class="exp-template-cat">${expEsc(exp.category || 'Custom')}</span>
                </div>
                <p class="exp-card-desc">${expEsc(exp.description)}</p>
                <div class="exp-card-metrics">
                  <span class="exp-metric-pill">${nodeCount} Nodes</span>
                  <span class="exp-metric-pill">${jarvisCount} Jarvis</span>
                  <span class="exp-metric-pill">${outputCount} Outputs</span>
                </div>
              </div>
              <div class="exp-card-foot">
                <span class="exp-card-updated">${expEsc(exp.updatedLabel || 'Just now')}</span>
                <div class="mem-actions">
                  <button type="button" class="exp-btn exp-btn-sm" data-rename-exp="${expEsc(exp.id)}">Rename</button>
                  <button type="button" class="exp-btn exp-btn-sm" data-dup-exp="${expEsc(exp.id)}">Duplicate</button>
                  <button type="button" class="exp-btn exp-btn-sm exp-btn-danger" data-del-exp="${expEsc(exp.id)}" aria-label="Delete ${expEsc(exp.name)}">×</button>
                </div>
              </div>
            </article>`;
          }).join('') : `<div class="empty" style="grid-column:1/-1"><h2>No matching experiments</h2><p>Create a new blank experiment or launch one of the 6 templates above.</p></div>`}
        </div>
      </section>
    </div>`;

    root.querySelector('[data-create-blank]').addEventListener('click', () => {
      const created = createExperimentFromTemplate('blank', `Untitled Experiment ${store.experiments.length + 1}`);
      store.experiments.unshift(created);
      saveExpStore(store);
      openExperiment(created.id);
    });

    root.querySelectorAll('[data-launch-tpl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const created = createExperimentFromTemplate(btn.dataset.launchTpl);
        store.experiments.unshift(created);
        saveExpStore(store);
        openExperiment(created.id);
      });
    });

    root.querySelectorAll('[data-exp-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        filterTab = btn.dataset.expFilter;
        renderOverview();
      });
    });

    root.querySelector('[data-exp-search]').addEventListener('input', e => {
      searchQuery = e.target.value;
      renderOverview();
      const inp = root.querySelector('[data-exp-search]');
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });

    root.querySelectorAll('[data-open-exp]').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('[data-star-exp]')) return;
        openExperiment(el.dataset.openExp);
      });
    });

    root.querySelectorAll('[data-star-exp]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const target = store.experiments.find(x => x.id === btn.dataset.starExp);
        if (!target) return;
        target.starred = !target.starred;
        saveExpStore(store);
        renderOverview();
      });
    });

    root.querySelectorAll('[data-rename-exp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = store.experiments.find(x => x.id === btn.dataset.renameExp);
        if (!target) return;
        const next = prompt('Rename experiment:', target.name);
        if (next && next.trim()) {
          target.name = next.trim();
          target.updatedAt = Date.now();
          target.updatedLabel = 'Today · ' + expTimeNow();
          saveExpStore(store);
          renderOverview();
        }
      });
    });

    root.querySelectorAll('[data-dup-exp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = store.experiments.find(x => x.id === btn.dataset.dupExp);
        if (!src) return;
        const copy = structuredClone(src);
        copy.id = 'exp-' + expUid().slice(0, 8);
        copy.name = `${src.name} (Copy)`;
        copy.updatedAt = Date.now();
        copy.updatedLabel = 'Today · ' + expTimeNow();
        store.experiments.unshift(copy);
        saveExpStore(store);
        renderOverview();
      });
    });

    root.querySelectorAll('[data-del-exp]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.experiments = store.experiments.filter(x => x.id !== btn.dataset.delExp);
        saveExpStore(store);
        renderOverview();
      });
    });
  }

  /* ================================================================
     NODE SPAWNERS (10 Custom Node Types)
     ================================================================ */

  function spawnCoords(exp, offsetIndex = 0) {
    const vp = root.querySelector('.exp-viewport');
    const rect = vp ? vp.getBoundingClientRect() : { width: 920, height: 560 };
    const cx = Math.round((rect.width / 2 - exp.viewport.x) / exp.viewport.zoom - 140 + (offsetIndex * 28));
    const cy = Math.round((rect.height / 2 - exp.viewport.y) / exp.viewport.zoom - 80 + (offsetIndex * 24));
    return { x: cx, y: cy };
  }

  function addNode(exp, nodeData) {
    pushUndoBeforeMutate(exp);
    const pos = spawnCoords(exp, exp.nodes.length % 5);
    const node = {
      id: 'n-' + expUid().slice(0, 7),
      x: nodeData.x ?? pos.x,
      y: nodeData.y ?? pos.y,
      width: nodeData.width || 278,
      status: 'Ready',
      collapsed: false,
      ...nodeData,
    };
    exp.nodes.push(node);
    selectedNodeIds = new Set([node.id]);
    activePopover = null;
    commitChange(exp, { recordUndo: false });
    render();
    showToast(`Added ${node.title}`);
    return node;
  }

  function wrapOrCreateGroup(exp) {
    pushUndoBeforeMutate(exp);
    const chosen = exp.nodes.filter(n => selectedNodeIds.has(n.id) && n.type !== 'experimentGroupNode');
    let x, y, width, height;
    if (chosen.length) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const n of chosen) {
        const d = nodeDims(n);
        minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
        maxX = Math.max(maxX, n.x + d.w); maxY = Math.max(maxY, n.y + d.h);
      }
      x = Math.round(minX - 30);
      y = Math.round(minY - 64);
      width = Math.max(360, Math.round(maxX - minX + 60));
      height = Math.max(260, Math.round(maxY - minY + 94));
    } else {
      const pos = spawnCoords(exp, 0);
      x = pos.x - 100;
      y = pos.y - 80;
      width = 520;
      height = 340;
    }
    const groupCount = exp.nodes.filter(n => n.type === 'experimentGroupNode').length + 1;
    const grp = {
      id: 'grp-' + expUid().slice(0, 6),
      type: 'experimentGroupNode',
      x, y, width, height,
      title: `Experiment Group ${String.fromCharCode(64 + groupCount)}`,
      status: 'Draft',
      hypothesis: 'Define variant hypothesis for enclosed nodes.',
      result: 'Not measured yet',
    };
    exp.nodes.unshift(grp);
    selectedNodeIds = new Set([grp.id]);
    activePopover = null;
    commitChange(exp, { recordUndo: false });
    render();
    showToast(`Created ${grp.title}`);
  }

  function duplicateGroupNode(exp, grp) {
    pushUndoBeforeMutate(exp);
    const gw = grp.width || 520;
    const gh = grp.height || 340;
    const shiftY = gh + 44;

    const enclosed = exp.nodes.filter(n => {
      if (n.id === grp.id || n.type === 'experimentGroupNode') return false;
      const cx = n.x + (n.width || 270) / 2;
      const cy = n.y + (n.height || 160) / 2;
      return cx >= grp.x && cx <= grp.x + gw && cy >= grp.y && cy <= grp.y + gh;
    });

    const idMap = {};
    const newGrp = structuredClone(grp);
    newGrp.id = 'grp-' + expUid().slice(0, 6);
    newGrp.y = grp.y + shiftY;
    newGrp.title = grp.title.includes('Variant A') ? grp.title.replace('Variant A', 'Variant B') : `${grp.title} · Variant B`;
    newGrp.status = 'Draft';
    exp.nodes.unshift(newGrp);

    const enclosedIds = new Set(enclosed.map(n => n.id));
    for (const node of enclosed) {
      const clone = structuredClone(node);
      clone.id = 'n-' + expUid().slice(0, 7);
      clone.y = node.y + shiftY;
      idMap[node.id] = clone.id;
      exp.nodes.push(clone);
    }

    for (const edge of exp.edges) {
      if (enclosedIds.has(edge.source) && enclosedIds.has(edge.target)) {
        exp.edges.push({
          id: 'e-' + expUid().slice(0, 7),
          source: idMap[edge.source],
          target: idMap[edge.target],
        });
      }
    }

    commitChange(exp, { recordUndo: false });
    render();
    showToast(`Duplicated group with ${enclosed.length} enclosed nodes`);
  }

  /* ================================================================
     7-STAGE JARVIS EXECUTION ENGINE RUNNER & APPROVAL GATE
     ================================================================ */

  async function executeJarvisNode(exp, jarvisNode, { promptOverride, regenerateOutputId = null, bypassApproval = false } = {}) {
    if (runningJarvisId) return;
    const promptText = (promptOverride ?? jarvisNode.prompt ?? '').trim() || 'Synthesize experiment output from connected context.';
    jarvisNode.prompt = promptText;
    const upstream = resolveConnectedUpstream(jarvisNode.id, exp.nodes, exp.edges);

    if (!bypassApproval) {
      const approval = detectApprovalRequirement(jarvisNode, upstream.plugins, promptText);
      if (approval) {
        jarvisNode.status = 'Pending';
        jarvisNode.approvalPending = { ...approval, promptText, regenerateOutputId };
        jarvisNode.messages = [...(jarvisNode.messages || []), { sender: 'Jarvis', text: `Approval required: ${approval.reason}` }];
        commitChange(exp, { recordUndo: false });
        render();
        showToast('External action paused — approval required');
        return;
      }
    }

    jarvisNode.approvalPending = null;
    runningJarvisId = jarvisNode.id;
    jarvisNode.status = 'Processing';
    jarvisNode.messages = [...(jarvisNode.messages || []), { sender: 'You', text: promptText }];

    const stageDurations = [220, 170, 170, 220, 180, 210, 120];
    for (let i = 0; i < EXP_EXECUTION_STAGES.length; i++) {
      jarvisNode.stageIndex = i;
      if (i === 0) {
        readingNodeIds = new Set(upstream.inputs.map(n => n.id));
        flowingEdgeIds = new Set(upstream.edgeIds);
        upstream.inputs.forEach(n => { n.status = 'Reading'; });
      } else if (i === 3) {
        readingNodeIds = new Set(upstream.plugins.map(n => n.id));
        upstream.inputs.forEach(n => { n.status = n.type === 'contextNode' ? 'Synced' : 'Ready'; });
        upstream.plugins.forEach(p => {
          if (p.connectionStatus === 'Connected') {
            p.status = 'Processing';
            p.lastRun = expTimeNow();
            p.outputSummary = `Executed “${p.capability}” for ${jarvisNode.title} at ${p.lastRun}.`;
          } else {
            p.status = 'Pending';
            p.outputSummary = 'Pending Integration — transparently skipped during execution.';
          }
        });
      } else if (i >= 4) {
        readingNodeIds.clear();
        upstream.plugins.forEach(p => { p.status = p.connectionStatus === 'Connected' ? 'Synced' : 'Pending'; });
      }
      render();
      await new Promise(res => setTimeout(res, stageDurations[i]));
      if (store.activeExperimentId !== exp.id) {
        runningJarvisId = null;
        return;
      }
    }

    const result = synthesizeStructuredOutput(jarvisNode, upstream, promptText);
    pushUndoBeforeMutate(exp);

    if (regenerateOutputId) {
      const targetOut = exp.nodes.find(n => n.id === regenerateOutputId);
      if (targetOut) {
        const nextVerNum = (targetOut.versions?.length || 1) + 1;
        targetOut.versions = [...(targetOut.versions || []), { label: `v${nextVerNum}`, timestamp: result.timestamp, content: result.content }];
        targetOut.activeVersion = targetOut.versions.length - 1;
        targetOut.chartData = result.chartData;
        targetOut.status = 'Ready';
        revealedOutputId = targetOut.id;
      }
    } else {
      const pos = findNonOverlappingOutputPos(jarvisNode, exp.nodes, exp.edges, n => nodeDims(n));
      const outType = jarvisNode.outputType || 'Growth Experiment';
      const outNode = {
        id: 'n-out-' + expUid().slice(0, 6),
        type: 'outputNode',
        x: pos.x,
        y: pos.y,
        width: 365,
        title: `${outType} (v1)`,
        status: 'Ready',
        outputType: outType,
        sourceJarvisId: jarvisNode.id,
        activeVersion: 0,
        compareMode: false,
        chartData: result.chartData,
        versions: [{ label: 'v1', timestamp: result.timestamp, content: result.content }],
      };
      exp.nodes.push(outNode);
      exp.edges.push({ id: 'e-' + expUid().slice(0, 7), source: jarvisNode.id, target: outNode.id });
      revealedOutputId = outNode.id;
    }

    jarvisNode.status = 'Synced';
    jarvisNode.stageIndex = -1;
    jarvisNode.messages = [...(jarvisNode.messages || []), { sender: 'Jarvis', text: `Generated ${jarvisNode.outputType || 'output'} from ${upstream.inputs.length} connected source(s).` }];
    runningJarvisId = null;
    flowingEdgeIds.clear();
    readingNodeIds.clear();
    commitChange(exp, { recordUndo: false });
    render();
    showToast('Experiment execution completed');
    setTimeout(() => { revealedOutputId = null; }, 500);
  }

  /* ================================================================
     NODE RENDERERS (Shared NodeShell + 10 Specialized Node Bodies)
     ================================================================ */

  function renderNodeShell(exp, node, badgeText, bodyHtml, { hasIn = true, hasOut = true, resizable = false } = {}) {
    const isSelected = selectedNodeIds.has(node.id);
    const isReading = readingNodeIds.has(node.id);
    const isReveal = revealedOutputId === node.id;
    const statusSlug = (node.status || 'Ready').toLowerCase();
    const isEditingTitle = editingTitleNodeId === node.id;

    return `<div class="exp-node exp-node--${node.type} ${isSelected ? 'is-selected' : ''} ${isReading ? 'is-reading' : ''} ${isReveal ? 'is-output-reveal' : ''}"
      data-node-id="${expEsc(node.id)}"
      style="left:${node.x}px;top:${node.y}px;width:${node.width || 278}px;${node.height ? `min-height:${node.height}px` : ''}">
      ${hasIn ? `<span class="exp-handle exp-handle-in" data-handle="in" data-node-id="${expEsc(node.id)}" title="Connect input"></span>` : ''}
      ${hasOut ? `<span class="exp-handle exp-handle-out" data-handle="out" data-node-id="${expEsc(node.id)}" title="Drag to connect output"></span>` : ''}
      <div class="exp-node-header" data-drag-node="${expEsc(node.id)}">
        <div class="exp-node-header-top">
          <div class="exp-node-header-meta">
            <span class="exp-node-badge">${expEsc(badgeText)}</span>
            <span class="exp-status-pill exp-status--${statusSlug}">${expEsc(node.status || 'Ready')}</span>
          </div>
          <div class="exp-node-tools">
            <button type="button" class="exp-node-tool-btn" data-node-rename="${expEsc(node.id)}" title="Rename">✎</button>
            <button type="button" class="exp-node-tool-btn" data-node-collapse="${expEsc(node.id)}" title="Expand / collapse">${node.collapsed ? '▸' : '▾'}</button>
            <button type="button" class="exp-node-tool-btn" data-node-dup="${expEsc(node.id)}" title="Duplicate">⧉</button>
            <button type="button" class="exp-node-tool-btn" data-node-del="${expEsc(node.id)}" title="Delete">×</button>
          </div>
        </div>
        ${isEditingTitle
          ? `<input class="exp-node-title-input" data-title-input="${expEsc(node.id)}" value="${expEsc(node.title)}">`
          : `<span class="exp-node-title" data-dbl-title="${expEsc(node.id)}" title="Double-click to rename">${expEsc(node.title)}</span>`}
      </div>
      ${node.collapsed ? '' : `<div class="exp-node-body">${bodyHtml}</div>`}
      ${resizable ? `<span class="exp-resizer" data-resize-node="${expEsc(node.id)}" title="Drag to resize"></span>` : ''}
    </div>`;
  }

  function renderNodeHtml(exp, node) {
    if (node.type === 'experimentGroupNode') {
      const isSelected = selectedNodeIds.has(node.id);
      const isEditingTitle = editingTitleNodeId === node.id;
      return `<div class="exp-node exp-node--experimentGroupNode ${isSelected ? 'is-selected' : ''}"
        data-node-id="${expEsc(node.id)}"
        style="left:${node.x}px;top:${node.y}px;width:${node.width || 520}px;height:${node.height || 340}px">
        <div class="exp-group-head" data-drag-node="${expEsc(node.id)}">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">
            ${isEditingTitle
              ? `<input class="exp-node-title-input" data-title-input="${expEsc(node.id)}" value="${expEsc(node.title)}">`
              : `<strong class="exp-node-title" data-dbl-title="${expEsc(node.id)}" style="font-size:13px">${expEsc(node.title)}</strong>`}
            <button type="button" class="exp-group-status" data-cycle-group-status="${expEsc(node.id)}" title="Click to cycle status">${expEsc(node.status || 'Draft')}</button>
          </div>
          <div class="mem-actions">
            <button type="button" class="exp-btn exp-btn-sm" data-dup-group="${expEsc(node.id)}">Duplicate Group</button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-danger" data-node-del="${expEsc(node.id)}" aria-label="Delete group">×</button>
          </div>
        </div>
        <div class="exp-group-meta">
          <span>${expEsc(node.hypothesis || '')}</span>
          <span class="exp-mono">${expEsc(node.result || '')}</span>
        </div>
        <span class="exp-resizer" data-resize-node="${expEsc(node.id)}" title="Resize group"></span>
      </div>`;
    }

    if (node.type === 'contextNode') {
      const body = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <span class="exp-source-chip">${expEsc(node.category || 'CoLift Context')}</span>
          <span class="exp-mono" style="font-size:10px;color:var(--exp-text-muted)">Selective slice</span>
        </div>
        ${node.modifiedLocally ? `<div class="exp-local-mod"><span>Modified locally · original preserved</span><button type="button" class="exp-btn exp-btn-sm" data-ctx-reset="${expEsc(node.id)}">Reset</button></div>` : ''}
        <textarea class="exp-node-textarea" data-field="content" data-node-id="${expEsc(node.id)}" rows="3">${expEsc(node.content)}</textarea>`;
      return renderNodeShell(exp, node, 'Context', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'socialNode') {
      const plat = EXP_SOCIAL_PLATFORMS[node.platform] || EXP_SOCIAL_PLATFORMS.LinkedIn;
      const body = `
        <div class="exp-social-strip" style="--platform-color:${plat.color}">
          <strong style="font-size:11.5px;color:${plat.color}">${expEsc(node.platform)}</strong>
          <span class="exp-social-metrics">${expEsc(node.metrics || plat.metrics)}</span>
        </div>
        <textarea class="exp-node-textarea" data-field="hook" data-node-id="${expEsc(node.id)}" rows="2" placeholder="Extracted hook or angle…">${expEsc(node.hook || '')}</textarea>
        <div class="exp-social-links">
          ${(node.links || []).map((l, idx) => `<div class="exp-social-link-row"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${expEsc(l)}</span><button type="button" class="exp-node-tool-btn" data-social-rm-link="${expEsc(node.id)}:${idx}">×</button></div>`).join('')}
        </div>
        <button type="button" class="exp-btn exp-btn-sm" data-social-add-link="${expEsc(node.id)}">＋ Group another link</button>`;
      return renderNodeShell(exp, node, node.platform || 'Social', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'websiteNode') {
      const body = `
        <div style="display:flex;gap:6px;align-items:center">
          <input class="exp-node-input exp-mono" data-field="url" data-node-id="${expEsc(node.id)}" value="${expEsc(node.url || '')}" placeholder="https://…">
          ${node.url ? `<a class="exp-btn exp-btn-sm" href="${expEsc(node.url)}" target="_blank" rel="noopener noreferrer" title="Open URL">↗</a>` : ''}
        </div>
        <textarea class="exp-node-textarea" data-field="content" data-node-id="${expEsc(node.id)}" rows="2" placeholder="Extracted page content…">${expEsc(node.content || '')}</textarea>
        ${node.insights?.length ? `<div style="display:grid;gap:3px;font-size:11px;color:var(--exp-text-sec)">${node.insights.map(i => `<span>• ${expEsc(i)}</span>`).join('')}</div>` : ''}`;
      return renderNodeShell(exp, node, node.pageType || 'URL', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'fileNode') {
      const body = `
        <label class="exp-file-drop">
          <span>${expEsc(node.fileName || `Upload ${node.fileType || 'File'}`)}</span>
          <span class="exp-mono" style="font-size:10px">Browse</span>
          <input type="file" data-file-upload="${expEsc(node.id)}" accept=".txt,.csv,.md,.json,.pdf,.doc,.docx,.ppt,.pptx,image/*">
        </label>
        ${node.previewUrl ? `<img class="exp-file-thumb" src="${node.previewUrl}" alt="${expEsc(node.fileName || 'Uploaded image')}">` : ''}
        <textarea class="exp-node-textarea" data-field="content" data-node-id="${expEsc(node.id)}" rows="3" placeholder="Extracted text or file notes…">${expEsc(node.content || '')}</textarea>`;
      return renderNodeShell(exp, node, node.fileType || 'File', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'textNode') {
      const body = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <select class="exp-node-select" data-field="category" data-node-id="${expEsc(node.id)}" style="max-width:140px">
            ${EXP_TEXT_CATEGORIES.map(c => `<option ${node.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <div class="exp-md-bar">
            <button type="button" class="exp-md-btn" data-md="${expEsc(node.id)}:bold" title="Bold">B</button>
            <button type="button" class="exp-md-btn" data-md="${expEsc(node.id)}:h2" title="Heading">H</button>
            <button type="button" class="exp-md-btn" data-md="${expEsc(node.id)}:bullet" title="Bullet">•</button>
            <button type="button" class="exp-md-btn" data-md="${expEsc(node.id)}:check" title="Checklist">☑</button>
          </div>
        </div>
        <textarea class="exp-node-textarea" data-field="content" data-node-id="${expEsc(node.id)}" rows="4" placeholder="Write ideas, hypotheses, or constraints…">${expEsc(node.content || '')}</textarea>`;
      return renderNodeShell(exp, node, node.category || 'Note', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'voiceNode') {
      const isRec = recordingVoiceNodeId === node.id;
      const body = `
        <div class="exp-voice-bar ${isRec ? 'is-recording' : ''}">
          <div class="exp-voice-waves" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <button type="button" class="exp-btn exp-btn-sm ${isRec ? 'exp-btn-danger' : 'exp-btn-primary'}" data-voice-toggle="${expEsc(node.id)}">${isRec ? '■ Stop' : '● Record voice'}</button>
        </div>
        <textarea class="exp-node-textarea" data-field="transcript" data-node-id="${expEsc(node.id)}" rows="3" placeholder="Spoken thoughts transcribe here as editable text context…">${expEsc(node.transcript || '')}</textarea>`;
      return renderNodeShell(exp, node, 'Voice', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'pluginNode') {
      const reg = EXP_PLUGINS_REGISTRY.find(p => p.id === node.pluginId) || EXP_PLUGINS_REGISTRY[0];
      const isConnected = node.connectionStatus === 'Connected';
      const body = `
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="exp-status-pill ${isConnected ? 'exp-status--synced' : 'exp-status--pending'}">${expEsc(node.connectionStatus)}</span>
          ${node.approvalRequired ? '<span class="exp-status-pill exp-status--pending">Approval gated</span>' : ''}
        </div>
        <select class="exp-node-select" data-field="capability" data-node-id="${expEsc(node.id)}">
          ${reg.capabilities.map(cap => `<option ${node.capability === cap ? 'selected' : ''}>${expEsc(cap)}</option>`).join('')}
        </select>
        <div style="font-size:11px;color:var(--exp-text-sec)">${expEsc(node.outputSummary || reg.summary)}</div>
        <div class="exp-mono" style="font-size:10px;color:var(--exp-text-muted)">Last run: ${expEsc(node.lastRun || 'Never')}</div>`;
      return renderNodeShell(exp, node, node.category || 'Plugin', body, { hasIn: false, hasOut: true });
    }

    if (node.type === 'jarvisNode') {
      const upstream = resolveConnectedUpstream(node.id, exp.nodes, exp.edges);
      const isRunning = runningJarvisId === node.id && node.stageIndex >= 0;
      const pct = isRunning ? Math.round(((node.stageIndex + 1) / EXP_EXECUTION_STAGES.length) * 100) : 0;
      const stageLabel = isRunning ? EXP_EXECUTION_STAGES[node.stageIndex] : '';
      const preset = EXP_JARVIS_PRESETS.find(p => p.role === node.role) || EXP_JARVIS_PRESETS[0];

      const body = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
          <span class="exp-mono" style="font-size:10.5px;color:var(--exp-text-sec)">${upstream.inputs.length} context · ${upstream.plugins.length} plugins</span>
          <div style="display:flex;align-items:center;gap:6px">
            <label class="ck-switch" style="font-size:10.5px;color:var(--exp-text-sec)">
              <input type="checkbox" data-jarvis-auto="${expEsc(node.id)}" ${node.autoPlugins ? 'checked' : ''}>
              <span>Auto plugins</span>
            </label>
            <button type="button" class="exp-btn exp-btn-sm" data-jarvis-expand="${expEsc(node.id)}">Expand</button>
          </div>
        </div>
        ${(upstream.inputs.length || upstream.plugins.length) ? `
          <div class="exp-jarvis-sources">
            ${upstream.inputs.slice(0, 4).map(s => `<span class="exp-source-chip">${expEsc(s.title)}</span>`).join('')}
            ${upstream.plugins.map(p => `<span class="exp-source-chip">⚡ ${expEsc(p.title)}</span>`).join('')}
          </div>` : `<div style="font-size:11px;color:var(--exp-text-muted)">Wire context or plugin nodes into the left handle to feed Jarvis.</div>`}
        ${isRunning ? `
          <div class="exp-stage-box">
            <div class="exp-stage-row"><span>${expEsc(stageLabel)}…</span><span>${pct}%</span></div>
            <div class="exp-stage-track"><div class="exp-stage-fill" style="width:${pct}%"></div></div>
          </div>` : ''}
        ${node.approvalPending ? `
          <div class="exp-approval-box">
            <strong>⚠ Approval Required · ${expEsc(node.approvalPending.pluginName)}</strong>
            <span style="font-size:11px">${expEsc(node.approvalPending.reason)}</span>
            <div style="display:flex;gap:6px">
              <button type="button" class="exp-btn exp-btn-sm exp-btn-primary" data-approve-jarvis="${expEsc(node.id)}">Approve & Execute</button>
              <button type="button" class="exp-btn exp-btn-sm" data-cancel-approval="${expEsc(node.id)}">Cancel</button>
            </div>
          </div>` : ''}
        <div class="exp-jarvis-log">
          ${(node.messages || []).slice(-3).map(m => `<div class="exp-jarvis-msg ${m.sender === 'You' ? 'exp-jarvis-msg--user' : ''}"><small>${expEsc(m.sender)}</small>${expEsc(m.text)}</div>`).join('')}
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          <select class="exp-node-select" data-field="outputType" data-node-id="${expEsc(node.id)}" style="max-width:146px" title="Target output block type">
            ${EXP_OUTPUT_TYPES.map(t => `<option ${node.outputType === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
          <button type="button" class="exp-btn exp-btn-sm" data-jarvis-quick="${expEsc(node.id)}" title="Fill preset prompt">✦ Idea</button>
        </div>
        <div class="exp-jarvis-prompt-row">
          <input class="exp-node-input" data-field="prompt" data-node-id="${expEsc(node.id)}" value="${expEsc(node.prompt || '')}" placeholder="Instruct Jarvis…">
          <button type="button" class="exp-btn exp-btn-sm exp-btn-primary" data-run-jarvis="${expEsc(node.id)}" ${isRunning ? 'disabled' : ''}>${expIcon('play')}<span>Run</span></button>
        </div>`;
      return renderNodeShell(exp, node, `✦ ${preset.role}`, body, { hasIn: true, hasOut: true, resizable: true });
    }

    // outputNode
    const versions = node.versions || [{ label: 'v1', timestamp: expTimeNow(), content: '' }];
    const activeIdx = Math.min(node.activeVersion || 0, versions.length - 1);
    const currentVer = versions[activeIdx];
    const prevVer = activeIdx > 0 ? versions[activeIdx - 1] : null;
    const isEditing = editingOutputNodeId === node.id;

    const body = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
        <span class="exp-source-chip">${expEsc(node.outputType || 'Output')}</span>
        <span class="exp-mono" style="font-size:10px;color:var(--exp-text-muted)">${expEsc(currentVer.label)} · ${expEsc(currentVer.timestamp)} (${versions.length} ver)</span>
      </div>
      ${node.chartData?.length ? `
        <div class="exp-chart-bars">
          ${node.chartData.map(bar => `
            <div class="exp-bar-row">
              <span>${expEsc(bar.label)}</span>
              <div class="exp-bar-track"><div class="exp-bar-fill ${bar.predicted ? 'exp-bar-fill--pred' : ''}" style="width:${Math.min(100, bar.value)}%"></div></div>
              <span style="text-align:right">${expEsc(bar.display)}</span>
            </div>
          `).join('')}
        </div>` : ''}
      ${isEditing
        ? `<textarea class="exp-node-textarea" data-output-edit-text="${expEsc(node.id)}" rows="5">${expEsc(currentVer.content)}</textarea>
           <button type="button" class="exp-btn exp-btn-sm exp-btn-primary" data-output-save-edit="${expEsc(node.id)}">Done editing</button>`
        : node.compareMode && prevVer
          ? `<div class="exp-output-compare">
               <div><strong class="exp-mono" style="font-size:10px">${expEsc(prevVer.label)} (Previous)</strong>\n${expEsc(prevVer.content)}</div>
               <div><strong class="exp-mono" style="font-size:10px">${expEsc(currentVer.label)} (Current)</strong>\n${expEsc(currentVer.content)}</div>
             </div>`
          : `<div class="exp-output-content">${expEsc(currentVer.content)}</div>`}
      <div class="exp-output-actions">
        <button type="button" class="exp-btn exp-btn-sm" data-out-edit="${expEsc(node.id)}">Edit</button>
        <button type="button" class="exp-btn exp-btn-sm" data-out-regen="${expEsc(node.id)}">Regenerate</button>
        ${prevVer ? `<button type="button" class="exp-btn exp-btn-sm" data-out-compare="${expEsc(node.id)}">${node.compareMode ? 'Single' : 'Compare'}</button>` : ''}
        <button type="button" class="exp-btn exp-btn-sm" data-out-var="${expEsc(node.id)}">Variation</button>
        <button type="button" class="exp-btn exp-btn-sm" data-out-copy="${expEsc(node.id)}">Copy</button>
        <button type="button" class="exp-btn exp-btn-sm" data-out-md="${expEsc(node.id)}">.md</button>
        <button type="button" class="exp-btn exp-btn-sm" data-out-ctx="${expEsc(node.id)}">Save to Context</button>
      </div>`;
    return renderNodeShell(exp, node, node.outputType || 'Output', body, { hasIn: true, hasOut: true });
  }

  /* ================================================================
     FLOATING 11-TOOL POPOVER RENDERER
     ================================================================ */

  function renderPopoverHtml(exp) {
    if (!activePopover) return '';
    const closeBtn = '<button type="button" class="exp-node-tool-btn" data-close-popover aria-label="Close">×</button>';

    if (activePopover === 'context') {
      const slices = getExpCoLiftContexts();
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>CoLift Context Slices</strong>${closeBtn}</div>
        <p class="exp-popover-sub">Pick an individual saved slice — edits stay local to this experiment.</p>
        <div class="exp-popover-list">
          ${slices.map((s, idx) => `<button type="button" class="exp-popover-item" data-spawn-ctx="${idx}"><div><strong>${expEsc(s.title)}</strong><small>${expEsc(s.category)}</small></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'social') {
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Social Media Signals</strong>${closeBtn}</div>
        <div class="exp-popover-list">
          ${Object.entries(EXP_SOCIAL_PLATFORMS).map(([plat, cfg]) => `<button type="button" class="exp-popover-item" data-spawn-social="${plat}"><div style="display:flex;align-items:center;gap:8px"><span class="channel-dot" style="background:${cfg.color}"></span><div><strong>${plat}</strong><small>${cfg.metrics}</small></div></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'website') {
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Website & URL</strong>${closeBtn}</div>
        <div class="exp-popover-list">
          ${EXP_WEBSITE_TYPES.map(t => `<button type="button" class="exp-popover-item" data-spawn-web="${t}"><div><strong>${t}</strong><small>Extract editable content & insights</small></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'file') {
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Upload Files</strong>${closeBtn}</div>
        <div class="exp-popover-list">
          ${EXP_FILE_TYPES.map(t => `<button type="button" class="exp-popover-item" data-spawn-file="${t}"><div><strong>${t}</strong><small>Local FileReader preview & parsing</small></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'note') {
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Text & Notes</strong>${closeBtn}</div>
        <div class="exp-popover-list">
          ${EXP_TEXT_CATEGORIES.map(c => `<button type="button" class="exp-popover-item" data-spawn-note="${c}"><div><strong>${c}</strong><small>Editable Markdown note block</small></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'jarvis') {
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Jarvis Agent Presets</strong>${closeBtn}</div>
        <p class="exp-popover-sub">Spawn independent Jarvis nodes — each maintains isolated context & chat.</p>
        <div class="exp-popover-list">
          ${EXP_JARVIS_PRESETS.map(p => `<button type="button" class="exp-popover-item" data-spawn-jarvis="${p.id}"><div><strong>${p.name}</strong><small>Default output: ${p.defaultOutput}</small></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'plugin') {
      const connected = EXP_PLUGINS_REGISTRY.filter(p => p.status === 'Connected');
      const pending = EXP_PLUGINS_REGISTRY.filter(p => p.status !== 'Connected');
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Plugins & Integrations</strong>${closeBtn}</div>
        <div class="exp-popover-section">Operational (Connected)</div>
        <div class="exp-popover-list">
          ${connected.map(p => `<button type="button" class="exp-popover-item" data-spawn-plugin="${p.id}"><div><strong>${p.name}</strong><small>${p.category}${p.approvalRequired ? ' · Approval gated' : ''}</small></div><span>＋</span></button>`).join('')}
        </div>
        <div class="exp-popover-section">Pending Integration</div>
        <div class="exp-popover-list">
          ${pending.map(p => `<button type="button" class="exp-popover-item" data-spawn-plugin="${p.id}"><div><strong>${p.name}</strong><small>Pending · Transparently skipped</small></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    if (activePopover === 'output') {
      const otherOutputs = [];
      for (const other of store.experiments) {
        if (other.id === exp.id) continue;
        for (const n of other.nodes) {
          if (n.type === 'outputNode') otherOutputs.push({ expName: other.name, node: n });
        }
      }
      return `<div class="exp-popover">
        <div class="exp-popover-head"><strong>Output Blocks & Reuse</strong>${closeBtn}</div>
        ${otherOutputs.length ? `
          <div class="exp-popover-section">Import Previous Outputs</div>
          <div class="exp-popover-list">
            ${otherOutputs.slice(0, 4).map((item, idx) => `<button type="button" class="exp-popover-item" data-import-out="${idx}"><div><strong>${expEsc(item.node.title)}</strong><small>From: ${expEsc(item.expName)}</small></div><span>↓</span></button>`).join('')}
          </div>` : ''}
        <div class="exp-popover-section">14 Structured Output Types</div>
        <div class="exp-popover-list">
          ${EXP_OUTPUT_TYPES.map(t => `<button type="button" class="exp-popover-item" data-spawn-output="${t}"><div><strong>${t}</strong></div><span>＋</span></button>`).join('')}
        </div>
      </div>`;
    }

    return '';
  }

  /* ================================================================
     DRAWERS & MODALS (Hypothesis/Versions, Share, Export, Jarvis Modal)
     ================================================================ */

  function renderOverlayHtml(exp) {
    if (activeDrawer === 'hypothesis') {
      const m = exp.metadata || {};
      return `<div class="exp-drawer-overlay" data-close-overlay>
        <aside class="exp-drawer" role="dialog" aria-label="Hypothesis and Versions">
          <div class="exp-drawer-head">
            <h3>Hypothesis & Versions</h3>
            <button type="button" class="exp-btn exp-btn-sm" data-close-overlay-btn>Close</button>
          </div>
          <div style="padding:10px 16px 0">
            <div class="seo-subtabs">
              <button type="button" class="seo-subtab" data-drawer-tab="hypothesis" aria-selected="${String(drawerTab === 'hypothesis')}">Hypothesis & Results</button>
              <button type="button" class="seo-subtab" data-drawer-tab="versions" aria-selected="${String(drawerTab === 'versions')}">Versions (${(exp.versions || []).length})</button>
            </div>
          </div>
          <div class="exp-drawer-body">
            ${drawerTab === 'hypothesis' ? `
              <form data-hyp-form style="display:grid;gap:10px">
                <label class="mem-field">Experiment Objective<input class="exp-node-input" name="objective" value="${expEsc(m.objective || '')}"></label>
                <label class="mem-field">Hypothesis<textarea class="exp-node-textarea" name="hypothesis" rows="2">${expEsc(m.hypothesis || '')}</textarea></label>
                <label class="mem-field">Target Audience<input class="exp-node-input" name="targetAudience" value="${expEsc(m.targetAudience || '')}"></label>
                <label class="mem-field">Success Metric<input class="exp-node-input" name="successMetric" value="${expEsc(m.successMetric || '')}"></label>
                <label class="mem-field">Measured Baseline<input class="exp-node-input" name="measuredBaseline" value="${expEsc(m.measuredBaseline || '')}"></label>
                <label class="mem-field">Expected Outcome (Predicted)<input class="exp-node-input" name="expectedOutcome" value="${expEsc(m.expectedOutcome || '')}"></label>
                <label class="mem-field">Actual Measured Outcome<input class="exp-node-input" name="actualOutcome" value="${expEsc(m.actualOutcome || '')}"></label>
                <label class="mem-field">Validated Learnings<textarea class="exp-node-textarea" name="learnings" rows="3" placeholder="Capture what worked or failed to feed back into CoLift Context…">${expEsc(m.learnings || '')}</textarea></label>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button type="submit" class="exp-btn exp-btn-primary">Save metadata</button>
                  <button type="button" class="exp-btn" data-save-learnings-ctx>Save Experiment Learnings to CoLift Context</button>
                </div>
              </form>
            ` : `
              <form data-save-ver-form style="display:flex;gap:6px">
                <input class="exp-node-input" name="label" placeholder="Snapshot label (e.g. Before Variant B)" required>
                <button type="submit" class="exp-btn exp-btn-primary">Save snapshot</button>
              </form>
              <div class="exp-popover-list">
                ${(exp.versions || []).map((v, idx) => `
                  <div class="exp-popover-item">
                    <div>
                      <strong>${expEsc(v.label)}</strong>
                      <small>${expEsc(v.timestamp)} · ${v.nodes.length} nodes</small>
                    </div>
                    <button type="button" class="exp-btn exp-btn-sm" data-restore-ver="${idx}">Restore</button>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </aside>
      </div>`;
    }

    if (activeModal === 'share') {
      const shareUrl = `https://app.colift.ai/experimental/${exp.id}?access=${sharePermission.toLowerCase()}`;
      return `<div class="exp-modal-overlay" data-close-overlay>
        <div class="exp-modal" role="dialog" aria-label="Share experiment">
          <div class="exp-popover-head"><strong>Share Experiment</strong><button type="button" class="exp-btn exp-btn-sm" data-close-overlay-btn>Close</button></div>
          <label class="mem-field">Link permission scope
            <select class="exp-node-select" data-share-perm>
              ${['Viewer', 'Commenter', 'Editor'].map(p => `<option ${sharePermission === p ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </label>
          <div style="display:flex;gap:8px">
            <input class="exp-node-input exp-mono" readonly value="${shareUrl}">
            <button type="button" class="exp-btn exp-btn-primary" data-copy-share="${shareUrl}">Copy link</button>
          </div>
        </div>
      </div>`;
    }

    if (activeModal === 'export') {
      return `<div class="exp-modal-overlay" data-close-overlay>
        <div class="exp-modal" role="dialog" aria-label="Export experiment">
          <div class="exp-popover-head"><strong>Export Experiment</strong><button type="button" class="exp-btn exp-btn-sm" data-close-overlay-btn>Close</button></div>
          <p class="exp-popover-sub">Export a clean Markdown strategy brief or a complete JSON graph snapshot for backup or reuse.</p>
          <div style="display:grid;gap:8px">
            <button type="button" class="exp-popover-item" data-export-md><div><strong>Markdown Strategy Brief (.md)</strong><small>Includes hypothesis, connected context, and all generated outputs</small></div><span>Download ↓</span></button>
            <button type="button" class="exp-popover-item" data-export-json><div><strong>Full Graph Snapshot (.json)</strong><small>Complete nodes, edges, viewport, metadata, and version history</small></div><span>Download ↓</span></button>
          </div>
        </div>
      </div>`;
    }

    if (activeModal === 'templates') {
      return `<div class="exp-modal-overlay" data-close-overlay>
        <div class="exp-modal" role="dialog" aria-label="Explore templates">
          <div class="exp-popover-head"><strong>Explore Templates</strong><button type="button" class="exp-btn exp-btn-sm" data-close-overlay-btn>Close</button></div>
          <div class="exp-popover-list">
            ${EXP_TEMPLATES.filter(t => t.id !== 'blank').map(t => `<button type="button" class="exp-popover-item" data-apply-tpl="${t.id}"><div><strong>${t.name}</strong><small>${t.summary}</small></div><span>Load ↗</span></button>`).join('')}
          </div>
        </div>
      </div>`;
    }

    if (activeModal && typeof activeModal === 'object' && activeModal.type === 'jarvis') {
      const jn = exp.nodes.find(n => n.id === activeModal.nodeId);
      if (!jn) return '';
      const upstream = resolveConnectedUpstream(jn.id, exp.nodes, exp.edges);
      const preset = EXP_JARVIS_PRESETS.find(p => p.role === jn.role) || EXP_JARVIS_PRESETS[0];
      return `<div class="exp-modal-overlay" data-close-overlay>
        <div class="exp-modal" role="dialog" aria-label="Jarvis expanded conversation">
          <div class="exp-popover-head"><strong>✦ ${expEsc(jn.title)}</strong><button type="button" class="exp-btn exp-btn-sm" data-close-overlay-btn>Close</button></div>
          <div class="exp-jarvis-sources">
            ${upstream.inputs.map(i => `<span class="exp-source-chip">${expEsc(i.title)}</span>`).join('')}
            ${upstream.plugins.map(p => `<span class="exp-source-chip">⚡ ${expEsc(p.title)}</span>`).join('')}
          </div>
          <div class="exp-jarvis-log" style="max-height:260px">
            ${(jn.messages || []).map(m => `<div class="exp-jarvis-msg ${m.sender === 'You' ? 'exp-jarvis-msg--user' : ''}"><small>${expEsc(m.sender)}</small>${expEsc(m.text)}</div>`).join('')}
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${preset.quickPrompts.map(q => `<button type="button" class="exp-btn exp-btn-sm" data-modal-qprompt="${expEsc(q)}">${expEsc(q)}</button>`).join('')}
          </div>
          <form data-modal-jarvis-form="${expEsc(jn.id)}" style="display:flex;gap:8px">
            <input class="exp-node-input" name="prompt" value="${expEsc(jn.prompt || '')}" placeholder="Instruct Jarvis…" required>
            <button type="submit" class="exp-btn exp-btn-primary">Run Jarvis</button>
          </form>
        </div>
      </div>`;
    }

    return '';
  }

  /* ================================================================
     CANVAS WORKSPACE RENDER
     ================================================================ */

  function renderCanvas(exp) {
    workspaceShell?.classList.add('exp-canvas-active');
    const resolvedTheme = resolveExpTheme(themePref);
    const hasNodes = exp.nodes.length > 0;

    const railTools = [
      { id: 'mode', icon: mode === 'pan' ? 'hand' : 'cursor', label: mode === 'pan' ? 'Pan Mode (click to switch to Select)' : 'Select Mode (click to switch to Pan)' },
      { sep: true },
      { id: 'context', icon: 'context', label: 'CoLift Context' },
      { id: 'social', icon: 'social', label: 'Social Media' },
      { id: 'website', icon: 'web', label: 'Website & URL' },
      { id: 'file', icon: 'file', label: 'Upload Files' },
      { id: 'note', icon: 'note', label: 'Text & Notes' },
      { id: 'voice', icon: 'mic', label: 'Voice Input' },
      { sep: true },
      { id: 'jarvis', icon: 'jarvis', label: 'Jarvis Agent' },
      { id: 'plugin', icon: 'plugin', label: 'Plugins' },
      { id: 'group', icon: 'group', label: 'Group Nodes' },
      { id: 'output', icon: 'output', label: 'Output Blocks & Previous Outputs' },
    ];

    root.innerHTML = `<div class="exp-app" data-exp-theme="${resolvedTheme}">
      <div class="exp-workspace">
        <header class="exp-topbar">
          <div class="exp-topbar-left">
            <button type="button" class="exp-btn exp-btn-sm" data-exp-back>${expIcon('back')}<span>Overview</span></button>
            <input class="exp-title-input" data-exp-title value="${expEsc(exp.name)}" aria-label="Experiment title">
            <span class="exp-autosave ${autosaveState === 'saving' ? 'is-saving' : ''}"><span class="exp-autosave-dot"></span>${autosaveState === 'saving' ? 'Saving…' : `Autosaved · ${expTimeNow()}`}</span>
          </div>
          <div class="exp-topbar-right">
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon" data-exp-undo title="Undo (Cmd/Ctrl+Z)" ${undoStack.length ? '' : 'disabled'}>${expIcon('undo')}</button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon" data-exp-redo title="Redo (Cmd/Ctrl+Shift+Z)" ${redoStack.length ? '' : 'disabled'}>${expIcon('redo')}</button>
            <span class="exp-divider-v"></span>
            <button type="button" class="exp-btn exp-btn-sm" data-open-hyp>${expIcon('history')}<span>Hypothesis & Versions</span></button>
            <button type="button" class="exp-btn exp-btn-sm" data-open-share>${expIcon('share')}<span>Share</span></button>
            <button type="button" class="exp-btn exp-btn-sm" data-open-export>${expIcon('export')}<span>Export</span></button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon" data-toggle-theme title="Theme: ${themePref}">${expIcon(resolvedTheme === 'dark' ? 'sun' : 'moon')}</button>
            <span class="exp-divider-v"></span>
            <button type="button" class="exp-btn exp-btn-sm" data-open-jarvis-modal>${expIcon('jarvis')}<span>Open Jarvis</span></button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-primary" data-run-exp>${expIcon('play')}<span>Run Experiment</span></button>
          </div>
        </header>

        <div class="exp-viewport ${mode === 'pan' ? 'is-pan-mode' : ''}" data-exp-viewport>
          <aside class="exp-rail" aria-label="Canvas toolbar">
            ${railTools.map(t => t.sep
              ? '<span class="exp-rail-sep"></span>'
              : `<button type="button" class="exp-rail-btn ${(activePopover === t.id || (t.id === 'mode' && mode === 'pan')) ? 'is-active' : ''}" data-rail-tool="${t.id}" title="${t.label}" aria-label="${t.label}">${expIcon(t.icon)}</button>`
            ).join('')}
          </aside>

          ${renderPopoverHtml(exp)}

          ${!hasNodes ? `
            <div class="exp-empty-card">
              <div class="exp-empty-mark" aria-hidden="true">✦</div>
              <h2>Where context meets experimentation.</h2>
              <p>Connect your knowledge, leverage Jarvis, and turn ideas into actionable growth experiments.</p>
              <div class="exp-empty-actions">
                <button type="button" class="exp-btn exp-btn-primary" data-empty-first-node>Create your first node</button>
                <button type="button" class="exp-btn" data-empty-templates>Explore templates</button>
              </div>
            </div>` : ''}

          <div class="exp-stage" data-exp-stage>
            <svg class="exp-edges-svg" aria-hidden="true"></svg>
            ${exp.nodes.map(n => renderNodeHtml(exp, n)).join('')}
          </div>

          <div class="exp-bottom-controls" aria-label="Canvas controls">
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon ${mode === 'select' ? 'exp-btn-primary' : ''}" data-set-mode="select" title="Select mode">${expIcon('cursor')}</button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon ${mode === 'pan' ? 'exp-btn-primary' : ''}" data-set-mode="pan" title="Pan mode">${expIcon('hand')}</button>
            <span class="exp-divider-v"></span>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon" data-zoom-step="-0.15" title="Zoom out">−</button>
            <span class="exp-zoom-readout" data-zoom-readout>${Math.round(exp.viewport.zoom * 100)}%</span>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon" data-zoom-step="0.15" title="Zoom in">＋</button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon" data-fit-screen title="Fit to screen">${expIcon('fit')}</button>
            <button type="button" class="exp-btn exp-btn-sm exp-btn-icon ${showMinimap ? 'exp-btn-primary' : ''}" data-toggle-minimap title="Toggle minimap">${expIcon('map')}</button>
          </div>

          <div class="exp-minimap" ${showMinimap ? '' : 'hidden'} aria-label="Canvas minimap"></div>
        </div>

        ${renderOverlayHtml(exp)}
        ${toastMsg ? `<div class="exp-toast" role="status">${expEsc(toastMsg)}</div>` : ''}
      </div>
    </div>`;

    applyViewportTransform();
    renderEdgesLayer();
    bindCanvasEvents(exp);
  }

  /* ================================================================
     CANVAS INTERACTION BINDINGS (Pan, Zoom, Drag, Wire, Resize, Actions)
     ================================================================ */

  function bindCanvasEvents(exp) {
    const vp = root.querySelector('[data-exp-viewport]');
    const stage = root.querySelector('[data-exp-stage]');
    const svg = root.querySelector('.exp-edges-svg');

    // Top bar actions
    root.querySelector('[data-exp-back]').addEventListener('click', () => {
      store.activeExperimentId = null;
      saveExpStore(store);
      render();
    });

    const titleInp = root.querySelector('[data-exp-title]');
    titleInp.addEventListener('change', () => {
      exp.name = titleInp.value.trim() || exp.name;
      commitChange(exp);
    });

    root.querySelector('[data-exp-undo]')?.addEventListener('click', performUndo);
    root.querySelector('[data-exp-redo]')?.addEventListener('click', performRedo);
    root.querySelector('[data-open-hyp]').addEventListener('click', () => { activeDrawer = 'hypothesis'; activePopover = null; render(); });
    root.querySelector('[data-open-share]').addEventListener('click', () => { activeModal = 'share'; activePopover = null; render(); });
    root.querySelector('[data-open-export]').addEventListener('click', () => { activeModal = 'export'; activePopover = null; render(); });

    root.querySelector('[data-toggle-theme]').addEventListener('click', () => {
      const resolved = resolveExpTheme(themePref);
      themePref = resolved === 'dark' ? 'light' : 'dark';
      expStorageSet(EXP_THEME_KEY, themePref);
      render();
      showToast(`Switched canvas to ${themePref} mode`);
    });

    root.querySelector('[data-open-jarvis-modal]').addEventListener('click', () => {
      let target = exp.nodes.find(n => n.type === 'jarvisNode' && selectedNodeIds.has(n.id))
        || exp.nodes.find(n => n.type === 'jarvisNode');
      if (!target) {
        const p = EXP_JARVIS_PRESETS[2];
        target = addNode(exp, {
          type: 'jarvisNode', width: 342, height: 242, title: p.name, role: p.role,
          autoPlugins: true, outputType: p.defaultOutput, prompt: p.quickPrompts[0],
          stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: 'Ready to orchestrate your experiment.' }],
        });
      }
      activeModal = { type: 'jarvis', nodeId: target.id };
      render();
    });

    root.querySelector('[data-run-exp]').addEventListener('click', () => {
      let target = exp.nodes.find(n => n.type === 'jarvisNode' && selectedNodeIds.has(n.id))
        || exp.nodes.find(n => n.type === 'jarvisNode');
      if (!target) {
        showToast('Add a Jarvis Agent node to run the experiment');
        activePopover = 'jarvis';
        render();
        return;
      }
      executeJarvisNode(exp, target);
    });

    // Empty state actions
    root.querySelector('[data-empty-first-node]')?.addEventListener('click', () => {
      activePopover = 'context';
      render();
    });
    root.querySelector('[data-empty-templates]')?.addEventListener('click', () => {
      activeModal = 'templates';
      render();
    });

    // Left Floating Rail (11 tools)
    root.querySelectorAll('[data-rail-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.railTool;
        if (id === 'mode') {
          mode = mode === 'pan' ? 'select' : 'pan';
          render();
          return;
        }
        if (id === 'voice') {
          addNode(exp, { type: 'voiceNode', title: 'Voice Note', transcript: '' });
          return;
        }
        if (id === 'group') {
          wrapOrCreateGroup(exp);
          return;
        }
        activePopover = activePopover === id ? null : id;
        render();
      });
    });

    root.querySelector('[data-close-popover]')?.addEventListener('click', () => { activePopover = null; render(); });

    // Popover spawners
    root.querySelectorAll('[data-spawn-ctx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const slice = getExpCoLiftContexts()[Number(btn.dataset.spawnCtx)];
        if (!slice) return;
        addNode(exp, { type: 'contextNode', title: slice.title, status: 'Synced', sourceId: slice.id, category: slice.category, originalContent: slice.content, content: slice.content, modifiedLocally: false });
      });
    });

    root.querySelectorAll('[data-spawn-social]').forEach(btn => {
      btn.addEventListener('click', () => {
        const plat = btn.dataset.spawnSocial;
        const cfg = EXP_SOCIAL_PLATFORMS[plat];
        addNode(exp, { type: 'socialNode', title: `${plat} Signal`, platform: plat, metrics: cfg.metrics, hook: cfg.hook, links: [cfg.defaultUrl] });
      });
    });

    root.querySelectorAll('[data-spawn-web]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pageType = btn.dataset.spawnWeb;
        addNode(exp, { type: 'websiteNode', title: `${pageType} Reference`, pageType, url: 'https://colift.ai', content: 'Key messaging, positioning proof points, and CTA structure extracted from page.', insights: ['Clear above-the-fold headline', 'Direct conversion path'] });
      });
    });

    root.querySelectorAll('[data-spawn-file]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fileType = btn.dataset.spawnFile;
        addNode(exp, { type: 'fileNode', title: `${fileType} Asset`, fileType, fileName: '', content: '' });
      });
    });

    root.querySelectorAll('[data-spawn-note]').forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.spawnNote;
        addNode(exp, { type: 'textNode', title: `${category} Note`, category, content: '' });
      });
    });

    root.querySelectorAll('[data-spawn-jarvis]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = EXP_JARVIS_PRESETS.find(x => x.id === btn.dataset.spawnJarvis);
        if (!p) return;
        addNode(exp, { type: 'jarvisNode', width: 342, height: 242, title: p.name, role: p.role, autoPlugins: true, outputType: p.defaultOutput, prompt: p.quickPrompts[0], stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: `Initialized ${p.role}. Connect context cards to begin.` }] });
      });
    });

    root.querySelectorAll('[data-spawn-plugin]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = EXP_PLUGINS_REGISTRY.find(x => x.id === btn.dataset.spawnPlugin);
        if (!p) return;
        addNode(exp, { type: 'pluginNode', title: p.name, pluginId: p.id, category: p.category, status: p.status === 'Connected' ? 'Ready' : 'Pending', connectionStatus: p.status, approvalRequired: p.approvalRequired, capability: p.capabilities[0], lastRun: 'Never', outputSummary: p.summary });
      });
    });

    root.querySelectorAll('[data-spawn-output]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.spawnOutput;
        addNode(exp, { type: 'outputNode', width: 350, title: `${t} (v1)`, outputType: t, activeVersion: 0, compareMode: false, versions: [{ label: 'v1', timestamp: expTimeNow(), content: `Draft ${t} — connect an upstream Jarvis node and click Regenerate to synthesize.` }] });
      });
    });

    root.querySelectorAll('[data-import-out]').forEach(btn => {
      btn.addEventListener('click', () => {
        const otherOutputs = [];
        for (const other of store.experiments) {
          if (other.id === exp.id) continue;
          for (const n of other.nodes) if (n.type === 'outputNode') otherOutputs.push(n);
        }
        const src = otherOutputs[Number(btn.dataset.importOut)];
        if (!src) return;
        const copy = structuredClone(src);
        delete copy.id; delete copy.x; delete copy.y;
        copy.title = `${src.title} (Imported)`;
        addNode(exp, copy);
      });
    });

    // Bottom Canvas Controls
    root.querySelectorAll('[data-set-mode]').forEach(btn => btn.addEventListener('click', () => { mode = btn.dataset.setMode; render(); }));
    root.querySelectorAll('[data-zoom-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        exp.viewport.zoom = Math.min(2, Math.max(0.2, +(exp.viewport.zoom + Number(btn.dataset.zoomStep)).toFixed(2)));
        saveExpStore(store);
        applyViewportTransform();
      });
    });
    root.querySelector('[data-fit-screen]').addEventListener('click', fitToScreen);
    root.querySelector('[data-toggle-minimap]').addEventListener('click', () => {
      showMinimap = !showMinimap;
      render();
    });

    // Wheel Zoom
    vp.addEventListener('wheel', ev => {
      if (ev.target.closest('.exp-popover, .exp-jarvis-log, .exp-output-content, textarea')) return;
      ev.preventDefault();
      const rect = vp.getBoundingClientRect();
      const mx = ev.clientX - rect.left;
      const my = ev.clientY - rect.top;
      const oldZoom = exp.viewport.zoom;
      const delta = ev.deltaY < 0 ? 1.09 : 0.92;
      const nextZoom = Math.min(2, Math.max(0.2, +(oldZoom * delta).toFixed(2)));
      exp.viewport.x = Math.round(mx - ((mx - exp.viewport.x) / oldZoom) * nextZoom);
      exp.viewport.y = Math.round(my - ((my - exp.viewport.y) / oldZoom) * nextZoom);
      exp.viewport.zoom = nextZoom;
      applyViewportTransform();
    }, { passive: false });

    // Background Pan & Box-Select Marquee
    vp.addEventListener('pointerdown', ev => {
      if (ev.target !== vp && ev.target !== stage && !ev.target.classList.contains('exp-edges-svg')) return;
      activePopover = null;
      selectedEdgeId = null;
      if (mode === 'pan' || ev.button === 1) {
        vp.classList.add('is-panning');
        const sx = ev.clientX, sy = ev.clientY, ox = exp.viewport.x, oy = exp.viewport.y;
        const onMove = me => {
          exp.viewport.x = Math.round(ox + me.clientX - sx);
          exp.viewport.y = Math.round(oy + me.clientY - sy);
          applyViewportTransform();
        };
        const onUp = () => {
          vp.classList.remove('is-panning');
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          saveExpStore(store);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      } else {
        const vr = vp.getBoundingClientRect();
        const sx = ev.clientX - vr.left, sy = ev.clientY - vr.top;
        const box = document.createElement('div');
        box.className = 'exp-marquee';
        vp.append(box);
        let dragged = false;
        const onMove = me => {
          const cx = me.clientX - vr.left, cy = me.clientY - vr.top;
          if (Math.hypot(cx - sx, cy - sy) > 4) dragged = true;
          box.style.left = Math.min(sx, cx) + 'px';
          box.style.top = Math.min(sy, cy) + 'px';
          box.style.width = Math.abs(cx - sx) + 'px';
          box.style.height = Math.abs(cy - sy) + 'px';
        };
        const onUp = me => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          box.remove();
          if (!dragged) {
            selectedNodeIds.clear();
            render();
            return;
          }
          const cx = me.clientX - vr.left, cy = me.clientY - vr.top;
          const x1 = (Math.min(sx, cx) - exp.viewport.x) / exp.viewport.zoom;
          const y1 = (Math.min(sy, cy) - exp.viewport.y) / exp.viewport.zoom;
          const x2 = (Math.max(sx, cx) - exp.viewport.x) / exp.viewport.zoom;
          const y2 = (Math.max(sy, cy) - exp.viewport.y) / exp.viewport.zoom;
          selectedNodeIds = new Set(exp.nodes.filter(n => n.type !== 'experimentGroupNode' && n.x + (n.width || 270) > x1 && n.x < x2 && n.y + 120 > y1 && n.y < y2).map(n => n.id));
          render();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      }
    });

    // Node Dragging (including moving enclosed nodes with ExperimentGroupNode)
    root.querySelectorAll('[data-drag-node]').forEach(header => {
      header.addEventListener('pointerdown', ev => {
        if (ev.button !== 0 || ev.target.closest('button, input')) return;
        ev.stopPropagation();
        const nodeId = header.dataset.dragNode;
        const node = exp.nodes.find(n => n.id === nodeId);
        if (!node) return;
        if (!ev.shiftKey && !selectedNodeIds.has(nodeId)) {
          selectedNodeIds = new Set([nodeId]);
        } else if (ev.shiftKey) {
          if (selectedNodeIds.has(nodeId)) selectedNodeIds.delete(nodeId);
          else selectedNodeIds.add(nodeId);
        }
        root.querySelectorAll('.exp-node').forEach(el => el.classList.toggle('is-selected', selectedNodeIds.has(el.dataset.nodeId)));

        const moveList = [node];
        if (node.type === 'experimentGroupNode') {
          const gw = node.width || 520, gh = node.height || 340;
          for (const child of exp.nodes) {
            if (child.id === node.id || child.type === 'experimentGroupNode') continue;
            const cx = child.x + (child.width || 270) / 2;
            const cy = child.y + (child.height || 160) / 2;
            if (cx >= node.x && cx <= node.x + gw && cy >= node.y && cy <= node.y + gh) moveList.push(child);
          }
        } else if (selectedNodeIds.size > 1) {
          for (const id of selectedNodeIds) {
            const other = exp.nodes.find(n => n.id === id);
            if (other && other.id !== node.id && other.type !== 'experimentGroupNode') moveList.push(other);
          }
        }

        const startPos = moveList.map(n => ({ n, x: n.x, y: n.y }));
        const sx = ev.clientX, sy = ev.clientY;
        let moved = false;

        const onMove = me => {
          const dx = (me.clientX - sx) / exp.viewport.zoom;
          const dy = (me.clientY - sy) / exp.viewport.zoom;
          if (!moved && Math.hypot(dx, dy) > 3) {
            moved = true;
            pushUndoBeforeMutate(exp);
          }
          if (!moved) return;
          for (const item of startPos) {
            item.n.x = Math.round(item.x + dx);
            item.n.y = Math.round(item.y + dy);
            const el = root.querySelector(`.exp-node[data-node-id="${CSS.escape(item.n.id)}"]`);
            if (el) { el.style.left = item.n.x + 'px'; el.style.top = item.n.y + 'px'; }
          }
          renderEdgesLayer();
          renderMinimap();
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          if (moved) commitChange(exp, { recordUndo: false });
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    // Resize Handle on Jarvis & Group Nodes
    root.querySelectorAll('[data-resize-node]').forEach(handle => {
      handle.addEventListener('pointerdown', ev => {
        ev.stopPropagation();
        const node = exp.nodes.find(n => n.id === handle.dataset.resizeNode);
        if (!node) return;
        pushUndoBeforeMutate(exp);
        const sx = ev.clientX, sy = ev.clientY;
        const origW = node.width || 340;
        const origH = node.height || 240;
        const el = root.querySelector(`.exp-node[data-node-id="${CSS.escape(node.id)}"]`);
        const onMove = me => {
          node.width = Math.max(260, Math.round(origW + (me.clientX - sx) / exp.viewport.zoom));
          node.height = Math.max(190, Math.round(origH + (me.clientY - sy) / exp.viewport.zoom));
          if (el) {
            el.style.width = node.width + 'px';
            if (node.type === 'experimentGroupNode') el.style.height = node.height + 'px';
            else el.style.minHeight = node.height + 'px';
          }
          renderEdgesLayer();
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          commitChange(exp, { recordUndo: false });
          renderMinimap();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    // Interactive Drag-to-Connect Wires from Output Handles
    root.querySelectorAll('.exp-handle-out').forEach(handle => {
      handle.addEventListener('pointerdown', ev => {
        ev.stopPropagation();
        const srcId = handle.dataset.nodeId;
        const srcNode = exp.nodes.find(n => n.id === srcId);
        if (!srcNode) return;
        const d = nodeDims(srcNode);
        const x1 = srcNode.x + d.w;
        const y1 = srcNode.y + d.h / 2;
        const vr = vp.getBoundingClientRect();
        const tempPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        tempPath.setAttribute('class', 'exp-edge-temp');
        svg.append(tempPath);
        handle.classList.add('is-active');

        const onMove = me => {
          const x2 = (me.clientX - vr.left - exp.viewport.x) / exp.viewport.zoom;
          const y2 = (me.clientY - vr.top - exp.viewport.y) / exp.viewport.zoom;
          tempPath.setAttribute('d', bezierPath(x1, y1, x2, y2));
        };
        const onUp = me => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          tempPath.remove();
          handle.classList.remove('is-active');
          const elUnder = document.elementFromPoint(me.clientX, me.clientY);
          const targetNodeEl = elUnder?.closest('.exp-node');
          const targetId = targetNodeEl?.dataset.nodeId;
          if (!targetId || targetId === srcId) return;
          const targetNode = exp.nodes.find(n => n.id === targetId);
          if (!targetNode || targetNode.type === 'experimentGroupNode') return;
          const exists = exp.edges.some(e => e.source === srcId && e.target === targetId);
          if (!exists) {
            pushUndoBeforeMutate(exp);
            exp.edges.push({ id: 'e-' + expUid().slice(0, 7), source: srcId, target: targetId });
            commitChange(exp, { recordUndo: false });
            render();
            showToast(`Connected ${srcNode.title} → ${targetNode.title}`);
          }
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    // Shared Node Actions (Rename, Collapse, Duplicate, Delete)
    root.querySelectorAll('[data-node-rename], [data-dbl-title]').forEach(el => {
      const evt = el.hasAttribute('data-dbl-title') ? 'dblclick' : 'click';
      el.addEventListener(evt, e => {
        e.stopPropagation();
        editingTitleNodeId = el.dataset.nodeRename || el.dataset.dblTitle;
        render();
        const inp = root.querySelector(`[data-title-input="${CSS.escape(editingTitleNodeId)}"]`);
        inp?.focus();
        inp?.select();
      });
    });

    root.querySelectorAll('[data-title-input]').forEach(inp => {
      const commitTitle = () => {
        const node = exp.nodes.find(n => n.id === inp.dataset.titleInput);
        if (node && inp.value.trim()) {
          node.title = inp.value.trim();
          commitChange(exp);
        }
        editingTitleNodeId = null;
        render();
      };
      inp.addEventListener('blur', commitTitle);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') commitTitle(); });
    });

    root.querySelectorAll('[data-node-collapse]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.nodeCollapse);
        if (!node) return;
        node.collapsed = !node.collapsed;
        saveExpStore(store);
        render();
      });
    });

    root.querySelectorAll('[data-node-dup]').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = exp.nodes.find(n => n.id === btn.dataset.nodeDup);
        if (!src) return;
        const copy = structuredClone(src);
        delete copy.id;
        copy.x = src.x + 32;
        copy.y = src.y + 32;
        copy.title = `${src.title} (Copy)`;
        addNode(exp, copy);
      });
    });

    root.querySelectorAll('[data-node-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.nodeDel;
        pushUndoBeforeMutate(exp);
        exp.nodes = exp.nodes.filter(n => n.id !== id);
        exp.edges = exp.edges.filter(e => e.source !== id && e.target !== id);
        selectedNodeIds.delete(id);
        commitChange(exp, { recordUndo: false });
        render();
      });
    });

    // Inline Field Editing across Nodes
    root.querySelectorAll('[data-field]').forEach(field => {
      const handler = () => {
        const node = exp.nodes.find(n => n.id === field.dataset.nodeId);
        if (!node) return;
        const key = field.dataset.field;
        node[key] = field.value;
        if (node.type === 'contextNode' && key === 'content') {
          const wasMod = node.modifiedLocally;
          node.modifiedLocally = node.content !== node.originalContent;
          if (wasMod !== node.modifiedLocally) {
            commitChange(exp, { recordUndo: false });
            render();
            return;
          }
        }
        commitChange(exp, { recordUndo: false });
      };
      field.addEventListener('input', handler);
      field.addEventListener('change', handler);
    });

    // Context Node Reset
    root.querySelectorAll('[data-ctx-reset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.ctxReset);
        if (!node) return;
        node.content = node.originalContent;
        node.modifiedLocally = false;
        commitChange(exp);
        render();
        showToast('Restored original CoLift Context');
      });
    });

    // Social multi-link grouping
    root.querySelectorAll('[data-social-add-link]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.socialAddLink);
        if (!node) return;
        const url = prompt('Add another social URL to this box:', 'https://');
        if (url && url.trim()) {
          node.links = [...(node.links || []), url.trim()];
          commitChange(exp);
          render();
        }
      });
    });
    root.querySelectorAll('[data-social-rm-link]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [id, idx] = btn.dataset.socialRmLink.split(':');
        const node = exp.nodes.find(n => n.id === id);
        if (!node) return;
        node.links.splice(Number(idx), 1);
        commitChange(exp);
        render();
      });
    });

    // FileReader real upload
    root.querySelectorAll('[data-file-upload]').forEach(inp => {
      inp.addEventListener('change', () => {
        const node = exp.nodes.find(n => n.id === inp.dataset.fileUpload);
        const [file] = inp.files || [];
        if (!node || !file) return;
        node.fileName = file.name;
        const reader = new FileReader();
        if (file.type.startsWith('image/')) {
          reader.onload = () => {
            node.previewUrl = reader.result;
            node.content = `Image uploaded (${Math.round(file.size / 1024)} KB) — ready as visual context.`;
            node.status = 'Synced';
            commitChange(exp);
            render();
          };
          reader.readAsDataURL(file);
        } else if (/\.(txt|csv|md|json)$/i.test(file.name)) {
          reader.onload = () => {
            node.previewUrl = '';
            node.content = String(reader.result).slice(0, 1200);
            node.status = 'Synced';
            commitChange(exp);
            render();
          };
          reader.readAsText(file);
        } else {
          node.previewUrl = '';
          node.content = `Attached ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB). Extracted key document sections ready for Jarvis.`;
          node.status = 'Synced';
          commitChange(exp);
          render();
        }
      });
    });

    // Text Markdown shortcuts
    root.querySelectorAll('[data-md]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [id, fmt] = btn.dataset.md.split(':');
        const node = exp.nodes.find(n => n.id === id);
        if (!node) return;
        const snippets = { bold: ' **bold insight**', h2: '\n## Section', bullet: '\n• Key point', check: '\n- [ ] Action item' };
        node.content = (node.content || '') + (snippets[fmt] || '');
        commitChange(exp);
        render();
      });
    });

    // Voice Node Web Speech API + graceful fallback
    root.querySelectorAll('[data-voice-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.voiceToggle;
        const node = exp.nodes.find(n => n.id === id);
        if (!node) return;
        if (recordingVoiceNodeId === id) {
          recordingVoiceNodeId = null;
          try { speechRec?.stop(); } catch {}
          node.status = 'Ready';
          commitChange(exp);
          render();
          return;
        }
        recordingVoiceNodeId = id;
        node.status = 'Reading';
        render();
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SR) {
          try {
            speechRec = new SR();
            speechRec.continuous = false;
            speechRec.interimResults = false;
            speechRec.onresult = e => {
              const text = e.results[0][0].transcript;
              node.transcript = (node.transcript ? node.transcript + ' ' : '') + text;
              recordingVoiceNodeId = null;
              node.status = 'Synced';
              commitChange(exp);
              render();
            };
            speechRec.onerror = () => {
              recordingVoiceNodeId = null;
              node.transcript = (node.transcript ? node.transcript + '\n' : '') + 'Voice note: Test placing an interactive hero preview above the fold to increase self-serve demo requests.';
              node.status = 'Synced';
              commitChange(exp);
              render();
            };
            speechRec.start();
            return;
          } catch {}
        }
        // Graceful fallback dictation when Web Speech API is unavailable
        setTimeout(() => {
          if (recordingVoiceNodeId !== id) return;
          recordingVoiceNodeId = null;
          node.transcript = (node.transcript ? node.transcript + '\n' : '') + 'Voice memo: Let’s test a shorter hero copy angle paired with verified buyer metrics for Series A founders.';
          node.status = 'Synced';
          commitChange(exp);
          render();
          showToast('Voice transcript captured');
        }, 900);
      });
    });

    // Jarvis Node Controls
    root.querySelectorAll('[data-jarvis-auto]').forEach(cb => {
      cb.addEventListener('change', () => {
        const node = exp.nodes.find(n => n.id === cb.dataset.jarvisAuto);
        if (node) { node.autoPlugins = cb.checked; commitChange(exp); }
      });
    });
    root.querySelectorAll('[data-jarvis-expand]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeModal = { type: 'jarvis', nodeId: btn.dataset.jarvisExpand };
        render();
      });
    });
    root.querySelectorAll('[data-jarvis-quick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.jarvisQuick);
        const preset = EXP_JARVIS_PRESETS.find(p => p.role === node?.role) || EXP_JARVIS_PRESETS[0];
        if (!node) return;
        const nextIdx = (preset.quickPrompts.indexOf(node.prompt) + 1) % preset.quickPrompts.length;
        node.prompt = preset.quickPrompts[nextIdx];
        commitChange(exp);
        render();
      });
    });
    root.querySelectorAll('[data-run-jarvis]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.runJarvis);
        if (node) executeJarvisNode(exp, node);
      });
    });
    root.querySelectorAll('[data-approve-jarvis]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.approveJarvis);
        if (!node || !node.approvalPending) return;
        const { promptText, regenerateOutputId } = node.approvalPending;
        executeJarvisNode(exp, node, { promptOverride: promptText, regenerateOutputId, bypassApproval: true });
      });
    });
    root.querySelectorAll('[data-cancel-approval]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.cancelApproval);
        if (!node) return;
        node.approvalPending = null;
        node.status = 'Ready';
        node.messages = [...(node.messages || []), { sender: 'Jarvis', text: 'External action cancelled by user.' }];
        commitChange(exp);
        render();
      });
    });

    // Output Node Controls
    root.querySelectorAll('[data-out-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        editingOutputNodeId = editingOutputNodeId === btn.dataset.outEdit ? null : btn.dataset.outEdit;
        render();
      });
    });
    root.querySelectorAll('[data-output-save-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.outputSaveEdit);
        const ta = root.querySelector(`[data-output-edit-text="${CSS.escape(btn.dataset.outputSaveEdit)}"]`);
        if (node && ta) {
          const ver = node.versions[node.activeVersion || 0];
          if (ver) ver.content = ta.value;
          commitChange(exp);
        }
        editingOutputNodeId = null;
        render();
      });
    });
    root.querySelectorAll('[data-out-regen]').forEach(btn => {
      btn.addEventListener('click', () => {
        const outNode = exp.nodes.find(n => n.id === btn.dataset.outRegen);
        if (!outNode) return;
        const incomingEdge = exp.edges.find(e => e.target === outNode.id);
        const jarvis = exp.nodes.find(n => n.id === (outNode.sourceJarvisId || incomingEdge?.source) && n.type === 'jarvisNode')
          || exp.nodes.find(n => n.type === 'jarvisNode');
        if (!jarvis) { showToast('Connect a Jarvis node to regenerate'); return; }
        executeJarvisNode(exp, jarvis, { regenerateOutputId: outNode.id });
      });
    });
    root.querySelectorAll('[data-out-compare]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.outCompare);
        if (!node) return;
        node.compareMode = !node.compareMode;
        render();
      });
    });
    root.querySelectorAll('[data-out-var]').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = exp.nodes.find(n => n.id === btn.dataset.outVar);
        if (!src) return;
        const copy = structuredClone(src);
        delete copy.id;
        copy.x = src.x;
        copy.y = src.y + (src.height || 275) + 26;
        copy.title = `${src.outputType || 'Output'} · Variation B`;
        const cur = copy.versions[copy.activeVersion || 0];
        if (cur) cur.content = `Variation B (Contrarian Angle):\n\n${cur.content}`;
        const created = addNode(exp, copy);
        if (src.sourceJarvisId) {
          exp.edges.push({ id: 'e-' + expUid().slice(0, 7), source: src.sourceJarvisId, target: created.id });
          commitChange(exp, { recordUndo: false });
          render();
        }
      });
    });
    root.querySelectorAll('[data-out-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.outCopy);
        const content = node?.versions?.[node.activeVersion || 0]?.content || '';
        navigator.clipboard?.writeText(content).catch(() => {});
        showToast('Copied output to clipboard');
      });
    });
    root.querySelectorAll('[data-out-md]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.outMd);
        if (!node) return;
        const content = `# ${node.title}\n\n${node.versions?.[node.activeVersion || 0]?.content || ''}`;
        downloadTextFile(`${node.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`, content, 'text/markdown');
        showToast('Exported Markdown file');
      });
    });
    root.querySelectorAll('[data-out-ctx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = exp.nodes.find(n => n.id === btn.dataset.outCtx);
        if (!node) return;
        const content = node.versions?.[node.activeVersion || 0]?.content || '';
        saveExpToCoLiftContext(node.title, content, 'Custom', ['experimental', 'output']);
        showToast('Saved output to CoLift Company Knowledge');
      });
    });

    // Experiment Group Controls
    root.querySelectorAll('[data-cycle-group-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const grp = exp.nodes.find(n => n.id === btn.dataset.cycleGroupStatus);
        if (!grp) return;
        const cycle = ['Draft', 'Running', 'Iterating', 'Validated'];
        grp.status = cycle[(cycle.indexOf(grp.status) + 1) % cycle.length];
        commitChange(exp);
        render();
      });
    });
    root.querySelectorAll('[data-dup-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        const grp = exp.nodes.find(n => n.id === btn.dataset.dupGroup);
        if (grp) duplicateGroupNode(exp, grp);
      });
    });

    // Drawer & Modal Listeners
    root.querySelectorAll('[data-close-overlay-btn]').forEach(btn => btn.addEventListener('click', () => { activeDrawer = null; activeModal = null; render(); }));
    root.querySelector('[data-close-overlay]')?.addEventListener('click', ev => {
      if (ev.target.hasAttribute('data-close-overlay')) { activeDrawer = null; activeModal = null; render(); }
    });
    root.querySelectorAll('[data-drawer-tab]').forEach(btn => btn.addEventListener('click', () => { drawerTab = btn.dataset.drawerTab; render(); }));

    root.querySelector('[data-hyp-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      exp.metadata = Object.fromEntries(new FormData(e.target));
      commitChange(exp);
      showToast('Saved experiment hypothesis & metrics');
    });

    root.querySelector('[data-save-learnings-ctx]')?.addEventListener('click', () => {
      const form = root.querySelector('[data-hyp-form]');
      if (form) exp.metadata = Object.fromEntries(new FormData(form));
      const m = exp.metadata;
      const summary = `Experiment: ${exp.name}\nHypothesis: ${m.hypothesis || 'N/A'}\nBaseline: ${m.measuredBaseline || 'N/A'}\nMeasured Outcome: ${m.actualOutcome || m.expectedOutcome || 'Pending'}\nLearnings: ${m.learnings || 'Captured from Experimental Layer.'}`;
      saveExpToCoLiftContext(`Learning · ${exp.name}`, summary, 'Proof & Case Studies', ['learning', 'experimental']);
      commitChange(exp);
      showToast('Saved Experiment Learnings to CoLift Context');
    });

    root.querySelector('[data-save-ver-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const label = e.target.elements.label.value.trim();
      if (!label) return;
      exp.versions = exp.versions || [];
      exp.versions.unshift({
        id: 'ver-' + expUid().slice(0, 6),
        label,
        timestamp: 'Today · ' + expTimeNow(),
        nodes: structuredClone(exp.nodes),
        edges: structuredClone(exp.edges),
        metadata: structuredClone(exp.metadata),
      });
      commitChange(exp, { recordUndo: false });
      render();
      showToast(`Saved version snapshot “${label}”`);
    });

    root.querySelectorAll('[data-restore-ver]').forEach(btn => {
      btn.addEventListener('click', () => {
        const snap = exp.versions?.[Number(btn.dataset.restoreVer)];
        if (!snap) return;
        pushUndoBeforeMutate(exp);
        exp.nodes = structuredClone(snap.nodes);
        exp.edges = structuredClone(snap.edges);
        exp.metadata = structuredClone(snap.metadata || exp.metadata);
        activeDrawer = null;
        commitChange(exp, { recordUndo: false });
        render();
        showToast(`Restored snapshot “${snap.label}”`);
      });
    });

    root.querySelector('[data-share-perm]')?.addEventListener('change', e => { sharePermission = e.target.value; render(); });
    root.querySelector('[data-copy-share]')?.addEventListener('click', e => {
      navigator.clipboard?.writeText(e.target.dataset.copyShare).catch(() => {});
      showToast(`Copied ${sharePermission} share link`);
    });

    root.querySelector('[data-export-md]')?.addEventListener('click', () => {
      const m = exp.metadata || {};
      const outputs = exp.nodes.filter(n => n.type === 'outputNode');
      const md = [
        `# ${exp.name}`,
        '',
        `**Objective:** ${m.objective || '—'}`,
        `**Hypothesis:** ${m.hypothesis || '—'}`,
        `**Measured Baseline:** ${m.measuredBaseline || '—'}`,
        `**Expected Outcome (Predicted):** ${m.expectedOutcome || '—'}`,
        `**Actual Outcome:** ${m.actualOutcome || '—'}`,
        `**Validated Learnings:** ${m.learnings || '—'}`,
        '',
        '## Generated Outputs',
        ...outputs.map(o => `### ${o.title}\n\n${o.versions?.[o.activeVersion || 0]?.content || ''}\n`),
      ].join('\n');
      downloadTextFile(`${exp.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-brief.md`, md, 'text/markdown');
      activeModal = null;
      render();
      showToast('Exported Markdown Strategy Brief');
    });

    root.querySelector('[data-export-json]')?.addEventListener('click', () => {
      downloadTextFile(`${exp.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-graph.json`, JSON.stringify(exp, null, 2), 'application/json');
      activeModal = null;
      render();
      showToast('Exported JSON Graph Snapshot');
    });

    root.querySelectorAll('[data-apply-tpl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const built = buildTemplateGraph(btn.dataset.applyTpl);
        pushUndoBeforeMutate(exp);
        exp.nodes = built.nodes;
        exp.edges = built.edges;
        exp.metadata = built.metadata;
        exp.category = built.category;
        activeModal = null;
        commitChange(exp, { recordUndo: false });
        render();
        requestAnimationFrame(() => fitToScreen());
        showToast(`Loaded ${built.category} template`);
      });
    });

    root.querySelectorAll('[data-modal-qprompt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = root.querySelector('[data-modal-jarvis-form] input[name="prompt"]');
        if (inp) { inp.value = btn.dataset.modalQprompt; inp.focus(); }
      });
    });
    root.querySelector('[data-modal-jarvis-form]')?.addEventListener('submit', e => {
      e.preventDefault();
      const jn = exp.nodes.find(n => n.id === e.target.dataset.modalJarvisForm);
      const val = e.target.elements.prompt.value.trim();
      if (!jn || !val) return;
      activeModal = null;
      executeJarvisNode(exp, jn, { promptOverride: val });
    });
  }

  function downloadTextFile(filename, content, mime) {
    try {
      const blob = new Blob([content], { type: mime });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch {}
  }

  function render() {
    if (!document.body.contains(root)) {
      abortCtrl.abort();
      return;
    }
    const exp = getActiveExp();
    if (exp) renderCanvas(exp);
    else renderOverview();
  }

  // Global keyboard shortcuts (Undo / Redo / Escape) & cross-tab theme sync
  document.addEventListener('keydown', e => {
    if (!document.body.contains(root)) { abortCtrl.abort(); return; }
    if (!getActiveExp()) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      if (e.target.closest('input, textarea')) return;
      e.preventDefault();
      if (e.shiftKey) performRedo();
      else performUndo();
    } else if (e.key === 'Escape') {
      if (activeModal || activeDrawer || activePopover) {
        activeModal = null; activeDrawer = null; activePopover = null;
        render();
      }
    }
  }, { signal });

  window.addEventListener('storage', e => {
    if (e.key === EXP_THEME_KEY && e.newValue) {
      themePref = e.newValue;
      if (getActiveExp()) render();
    }
  }, { signal });

  window.addEventListener('themechange', () => {
    render();
  }, { signal });

  render();
}
