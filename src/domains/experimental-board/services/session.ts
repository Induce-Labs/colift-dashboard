// The board's state and actions. Components subscribe and redraw on every emit().
import { storageGet, uid, writeJson } from '@/shared/lib/storage';
import type { ContextLibrary, ContextSlice } from '@/shared/types/context';
import { EXP_EXECUTION_STAGES, EXP_JARVIS_PRESETS } from '../constants/catalog';
import type { Edge, Experiment, ExpNode, Store } from '../types';
import { detectApproval, freeOutputPosition, resolveUpstream, synthesizeOutput } from './engine';
import { buildTemplateGraph, createExperiment, sampleStore, timeNow } from './templates';

const STORE_KEY = 'colift-experimental-layer-v1';
export const BOARD_THEME_KEY = 'colift-experimental-theme';

const FALLBACK_CONTEXT: ContextSlice[] = [
  { id: 'ck-overview', title: 'Company Overview & Mission', category: 'Company Profile', content: 'All-in-one go-to-market platform uniting marketing, multi-channel outbound, landing page experimentation, and ICP signal intelligence in one workspace.' },
  { id: 'ck-offer', title: 'Product Positioning & Core Offer', category: 'Product & Offer', content: 'Replaces disconnected point tools so lean growth teams can ship landing page tests, run outbound plays, and act on live buyer intent without manual handoffs.' },
  { id: 'ck-icp', title: 'Ideal Customer Profile (ICP)', category: 'ICP & Personas', content: 'Seed to Series B SaaS founders, Heads of Growth, and GTM engineers at teams of 5–80 looking to turn website traffic and social intent into qualified pipeline.' },
  { id: 'ck-voice', title: 'Brand Voice & Writing Rules', category: 'Brand Voice', content: 'Direct, concrete, and calm editorial voice. Lead with measurable outcomes, keep sentences concise, and avoid generic hype or buzzwords.' },
  { id: 'ck-competitors', title: 'Competitive Differentiation', category: 'Competitors', content: 'Shared Memory layer feeds customer context automatically into every agent and experiment.' },
];

export type Modal = null | 'share' | 'export' | 'templates' | { type: 'jarvis'; nodeId: string };
export type NewNode = Partial<ExpNode> & { type: string; title: string };

const snapshotOf = (exp: Experiment) => JSON.stringify({ nodes: exp.nodes, edges: exp.edges, metadata: exp.metadata, name: exp.name });

export class BoardSession {
  store: Store;
  themePref = storageGet(BOARD_THEME_KEY) || '';
  filter = 'all';
  query = '';
  mode: 'select' | 'pan' = 'select';
  popover: string | null = null;
  selected = new Set<string>();
  selectedEdge: string | null = null;
  minimap = true;
  drawer: 'hypothesis' | null = null;
  drawerTab: 'hypothesis' | 'versions' = 'hypothesis';
  modal: Modal = null;
  sharePermission = 'Editor';
  saving = false;
  toast = '';
  runningJarvis: string | null = null;
  reading = new Set<string>();
  flowing = new Set<string>();
  revealed: string | null = null;
  editingTitle: string | null = null;
  editingOutput: string | null = null;
  recording: string | null = null;
  /** The canvas element, used to measure cards. */
  root: HTMLElement | null = null;
  /** Card sizes and canvas size as last laid out, for wires and the minimap. */
  sizes: Record<string, { w: number; h: number }> = {};
  view: { width: number; height: number } | null = null;

  private undoStack: string[] = [];
  private redoStack: string[] = [];
  private toastTimer: ReturnType<typeof setTimeout> | undefined;
  private speech: { stop: () => void } | null = null;
  private version = 0;
  private listeners = new Set<() => void>();

  constructor(private library: ContextLibrary) {
    this.store = this.load();
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  getVersion = () => this.version;
  emit = () => {
    this.version++;
    this.listeners.forEach((listener) => listener());
  };
  /** Changes view state and redraws. */
  set(change: Partial<BoardSession>) {
    Object.assign(this, change);
    this.emit();
  }

  /** Edits an experiment or card in place; follow with commit() or emit(). */
  patch<T extends object>(target: T, values: Partial<T>) {
    Object.assign(target, values);
  }

  attach(root: HTMLElement | null) {
    this.root = root;
  }

  /** Re-reads the layout after a redraw, and redraws once more if it moved. */
  measure() {
    const exp = this.active;
    const rect = this.viewportRect();
    if (!exp || !rect) return;
    const sizes = Object.fromEntries(exp.nodes.map((node) => [node.id, this.dims(node)]));
    const view = { width: rect.width, height: rect.height };
    if (JSON.stringify([sizes, view]) === JSON.stringify([this.sizes, this.view])) return;
    this.sizes = sizes;
    this.view = view;
    this.emit();
  }

  select(id: string, additive: boolean) {
    if (!additive && !this.selected.has(id)) this.selected = new Set([id]);
    else if (additive) {
      if (this.selected.has(id)) this.selected.delete(id);
      else this.selected.add(id);
    }
    this.emit();
  }

  // --- storage ---

  private load(): Store {
    try {
      const raw = storageGet(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Store;
        if (Array.isArray(parsed.experiments)) return parsed;
      }
    } catch {}
    return sampleStore(this.context());
  }

  persist() {
    writeJson(STORE_KEY, this.store);
  }

  context(): ContextSlice[] {
    const stored = this.library.read();
    return Array.isArray(stored) && stored.length ? stored : structuredClone(FALLBACK_CONTEXT);
  }

  saveToContext(title: string, content: string, category: string, tags: string[]) {
    this.library.write([{ id: 'ck-' + uid().slice(0, 8), title, category, source: 'Custom', active: true, tags, content }, ...this.context()]);
  }

  // --- basics ---

  get active(): Experiment | null {
    return this.store.experiments.find((e) => e.id === this.store.activeExperimentId) ?? null;
  }
  get canUndo() {
    return this.undoStack.length > 0;
  }
  get canRedo() {
    return this.redoStack.length > 0;
  }

  showToast(message: string) {
    this.toast = message;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.set({ toast: '' }), 2600);
    this.emit();
  }

  pushUndo(exp: Experiment) {
    this.undoStack.push(snapshotOf(exp));
    if (this.undoStack.length > 30) this.undoStack.shift();
    this.redoStack = [];
  }

  commit(exp: Experiment, { recordUndo = true } = {}) {
    if (recordUndo) this.pushUndo(exp);
    exp.updatedAt = Date.now();
    exp.updatedLabel = 'Today · ' + timeNow();
    this.saving = true;
    this.persist();
    setTimeout(() => this.set({ saving: false }), 240);
    this.emit();
  }

  private step(from: string[], to: string[], message: string) {
    const exp = this.active;
    const raw = exp && from.pop();
    if (!exp || !raw) return;
    to.push(snapshotOf(exp));
    const previous = JSON.parse(raw) as Pick<Experiment, 'nodes' | 'edges' | 'metadata' | 'name'>;
    Object.assign(exp, previous);
    this.persist();
    this.showToast(message);
  }
  undo = () => this.step(this.undoStack, this.redoStack, 'Undid last change');
  redo = () => this.step(this.redoStack, this.undoStack, 'Redid change');

  // --- library of experiments ---

  open(id: string) {
    this.store.activeExperimentId = id;
    this.undoStack = [];
    this.redoStack = [];
    this.selected.clear();
    this.selectedEdge = null;
    this.popover = null;
    this.drawer = null;
    this.modal = null;
    this.persist();
    this.emit();
    requestAnimationFrame(() => this.fit());
  }

  close() {
    this.store.activeExperimentId = null;
    this.persist();
    this.emit();
  }

  launch(templateId: string, name?: string) {
    const created = createExperiment(templateId, this.context(), name);
    this.store.experiments.unshift(created);
    this.persist();
    this.open(created.id);
  }

  toggleStar(id: string) {
    const target = this.store.experiments.find((e) => e.id === id);
    if (!target) return;
    target.starred = !target.starred;
    this.persist();
    this.emit();
  }

  rename(id: string, name: string) {
    const target = this.store.experiments.find((e) => e.id === id);
    if (!target) return;
    target.name = name;
    target.updatedAt = Date.now();
    target.updatedLabel = 'Today · ' + timeNow();
    this.persist();
    this.emit();
  }

  duplicate(id: string) {
    const source = this.store.experiments.find((e) => e.id === id);
    if (!source) return;
    this.store.experiments.unshift({ ...structuredClone(source), id: 'exp-' + uid().slice(0, 8), name: `${source.name} (Copy)`, updatedAt: Date.now(), updatedLabel: 'Today · ' + timeNow() });
    this.persist();
    this.emit();
  }

  remove(id: string) {
    this.store.experiments = this.store.experiments.filter((e) => e.id !== id);
    this.persist();
    this.emit();
  }

  // --- geometry ---

  nodeElement(id: string) {
    return this.root?.querySelector<HTMLElement>(`.exp-node[data-node-id="${CSS.escape(id)}"]`) ?? null;
  }
  private viewportRect() {
    return this.root?.querySelector('.exp-viewport')?.getBoundingClientRect() ?? null;
  }

  dims = (node: ExpNode) => {
    const element = this.nodeElement(node.id);
    return {
      w: node.width || (element ? element.offsetWidth : 280),
      h: node.height || (element ? element.offsetHeight : node.type === 'jarvisNode' ? 245 : 170),
    };
  };

  fit = () => {
    const exp = this.active;
    const rect = this.viewportRect();
    if (!exp || !rect) return;
    if (!exp.nodes.length) {
      exp.viewport = { x: 0, y: 0, zoom: 1 };
      this.emit();
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of exp.nodes) {
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + (n.width || 280));
      maxY = Math.max(maxY, n.y + (n.height || (n.type === 'jarvisNode' ? 245 : n.type === 'outputNode' ? 260 : 175)));
    }
    const padLeft = 82, padRight = 46, padY = 44;
    const width = Math.max(300, rect.width - padLeft - padRight);
    const height = Math.max(260, rect.height - padY * 2);
    const graphW = Math.max(260, maxX - minX);
    const graphH = Math.max(180, maxY - minY);
    const zoom = Math.min(1.1, Math.max(0.28, Math.min(width / graphW, height / graphH)));
    exp.viewport = {
      zoom: +zoom.toFixed(2),
      x: Math.round(padLeft + (width - graphW * zoom) / 2 - minX * zoom),
      y: Math.round(padY + (height - graphH * zoom) / 2 - minY * zoom),
    };
    this.persist();
    this.emit();
  };

  private spawnPoint(exp: Experiment, offset: number) {
    const rect = this.viewportRect() ?? { width: 920, height: 560 };
    return {
      x: Math.round((rect.width / 2 - exp.viewport.x) / exp.viewport.zoom - 140 + offset * 28),
      y: Math.round((rect.height / 2 - exp.viewport.y) / exp.viewport.zoom - 80 + offset * 24),
    };
  }

  // --- cards ---

  addNode(exp: Experiment, data: NewNode): ExpNode {
    this.pushUndo(exp);
    const point = this.spawnPoint(exp, exp.nodes.length % 5);
    const id = 'n-' + uid().slice(0, 7);
    // Same key order as before, so saved and exported graphs read the same.
    const node: ExpNode = { id, x: point.x, y: point.y, width: data.width || 278, status: 'Ready', collapsed: false, ...data };
    node.id = id;
    exp.nodes.push(node);
    this.selected = new Set([node.id]);
    this.popover = null;
    this.commit(exp, { recordUndo: false });
    this.showToast(`Added ${node.title}`);
    return node;
  }

  addJarvis(exp: Experiment, presetId: string, greeting: (role: string) => string) {
    const preset = EXP_JARVIS_PRESETS.find((p) => p.id === presetId);
    if (!preset) return null;
    return this.addNode(exp, {
      type: 'jarvisNode', width: 342, height: 242, title: preset.name, role: preset.role, autoPlugins: true, outputType: preset.defaultOutput,
      prompt: preset.quickPrompts[0], stageIndex: -1, approvalPending: null, messages: [{ sender: 'Jarvis', text: greeting(preset.role) }],
    });
  }

  connect(exp: Experiment, source: ExpNode, targetId: string) {
    const target = exp.nodes.find((n) => n.id === targetId);
    if (!target || target.type === 'experimentGroupNode') return;
    if (exp.edges.some((e) => e.source === source.id && e.target === targetId)) return;
    this.pushUndo(exp);
    exp.edges.push({ id: 'e-' + uid().slice(0, 7), source: source.id, target: targetId });
    this.commit(exp, { recordUndo: false });
    this.showToast(`Connected ${source.title} → ${target.title}`);
  }

  disconnect(exp: Experiment, edge: Edge) {
    this.pushUndo(exp);
    exp.edges = exp.edges.filter((e) => e.id !== edge.id);
    this.selectedEdge = null;
    this.commit(exp, { recordUndo: false });
  }

  deleteNode(exp: Experiment, id: string) {
    this.pushUndo(exp);
    exp.nodes = exp.nodes.filter((n) => n.id !== id);
    exp.edges = exp.edges.filter((e) => e.source !== id && e.target !== id);
    this.selected.delete(id);
    this.commit(exp, { recordUndo: false });
  }

  /** Cards whose centre sits inside a group. */
  enclosed(exp: Experiment, group: ExpNode) {
    const width = group.width || 520;
    const height = group.height || 340;
    return exp.nodes.filter((n) => {
      if (n.id === group.id || n.type === 'experimentGroupNode') return false;
      const cx = n.x + (n.width || 270) / 2;
      const cy = n.y + (n.height || 160) / 2;
      return cx >= group.x && cx <= group.x + width && cy >= group.y && cy <= group.y + height;
    });
  }

  createGroup(exp: Experiment) {
    this.pushUndo(exp);
    const chosen = exp.nodes.filter((n) => this.selected.has(n.id) && n.type !== 'experimentGroupNode');
    let box: { x: number; y: number; width: number; height: number };
    if (chosen.length) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const n of chosen) {
        const d = this.dims(n);
        minX = Math.min(minX, n.x);
        minY = Math.min(minY, n.y);
        maxX = Math.max(maxX, n.x + d.w);
        maxY = Math.max(maxY, n.y + d.h);
      }
      box = { x: Math.round(minX - 30), y: Math.round(minY - 64), width: Math.max(360, Math.round(maxX - minX + 60)), height: Math.max(260, Math.round(maxY - minY + 94)) };
    } else {
      const point = this.spawnPoint(exp, 0);
      box = { x: point.x - 100, y: point.y - 80, width: 520, height: 340 };
    }
    const count = exp.nodes.filter((n) => n.type === 'experimentGroupNode').length + 1;
    const group: ExpNode = {
      id: 'grp-' + uid().slice(0, 6), type: 'experimentGroupNode', ...box, title: `Experiment Group ${String.fromCharCode(64 + count)}`,
      status: 'Draft', hypothesis: 'Define variant hypothesis for enclosed nodes.', result: 'Not measured yet',
    };
    exp.nodes.unshift(group);
    this.selected = new Set([group.id]);
    this.popover = null;
    this.commit(exp, { recordUndo: false });
    this.showToast(`Created ${group.title}`);
  }

  duplicateGroup(exp: Experiment, group: ExpNode) {
    this.pushUndo(exp);
    const shift = (group.height || 340) + 44;
    const enclosed = this.enclosed(exp, group);
    exp.nodes.unshift({
      ...structuredClone(group),
      id: 'grp-' + uid().slice(0, 6),
      y: group.y + shift,
      title: group.title.includes('Variant A') ? group.title.replace('Variant A', 'Variant B') : `${group.title} · Variant B`,
      status: 'Draft',
    });
    const ids = new Map<string, string>();
    for (const node of enclosed) {
      const clone = { ...structuredClone(node), id: 'n-' + uid().slice(0, 7), y: node.y + shift };
      ids.set(node.id, clone.id);
      exp.nodes.push(clone);
    }
    for (const edge of [...exp.edges]) {
      const source = ids.get(edge.source);
      const target = ids.get(edge.target);
      if (source && target) exp.edges.push({ id: 'e-' + uid().slice(0, 7), source, target });
    }
    this.commit(exp, { recordUndo: false });
    this.showToast(`Duplicated group with ${enclosed.length} enclosed nodes`);
  }

  loadTemplate(exp: Experiment, templateId: string) {
    const built = buildTemplateGraph(templateId, this.context());
    this.pushUndo(exp);
    Object.assign(exp, { nodes: built.nodes, edges: built.edges, metadata: built.metadata, category: built.category });
    this.modal = null;
    this.commit(exp, { recordUndo: false });
    requestAnimationFrame(() => this.fit());
    this.showToast(`Loaded ${built.category} template`);
  }

  // --- simulated agent run ---

  async run(exp: Experiment, jarvis: ExpNode, options: { prompt?: string; regenerate?: string | null; approved?: boolean } = {}) {
    if (this.runningJarvis) return;
    const prompt = (options.prompt ?? jarvis.prompt ?? '').trim() || 'Synthesize experiment output from connected context.';
    jarvis.prompt = prompt;
    const upstream = resolveUpstream(jarvis.id, exp.nodes, exp.edges);
    const say = (sender: string, text: string) => {
      jarvis.messages = [...(jarvis.messages ?? []), { sender, text }];
    };

    if (!options.approved) {
      const approval = detectApproval(upstream.plugins, prompt);
      if (approval) {
        jarvis.status = 'Pending';
        jarvis.approvalPending = { ...approval, promptText: prompt, regenerateOutputId: options.regenerate ?? null };
        say('Jarvis', `Approval required: ${approval.reason}`);
        this.commit(exp, { recordUndo: false });
        this.showToast('External action paused — approval required');
        return;
      }
    }

    jarvis.approvalPending = null;
    this.runningJarvis = jarvis.id;
    jarvis.status = 'Processing';
    say('You', prompt);

    const durations = [220, 170, 170, 220, 180, 210, 120];
    for (let stage = 0; stage < EXP_EXECUTION_STAGES.length; stage++) {
      jarvis.stageIndex = stage;
      if (stage === 0) {
        this.reading = new Set(upstream.inputs.map((n) => n.id));
        this.flowing = new Set(upstream.edgeIds);
        upstream.inputs.forEach((n) => { n.status = 'Reading'; });
      } else if (stage === 3) {
        this.reading = new Set(upstream.plugins.map((n) => n.id));
        upstream.inputs.forEach((n) => { n.status = n.type === 'contextNode' ? 'Synced' : 'Ready'; });
        upstream.plugins.forEach((p) => {
          if (p.connectionStatus === 'Connected') {
            p.status = 'Processing';
            p.lastRun = timeNow();
            p.outputSummary = `Executed “${p.capability}” for ${jarvis.title} at ${p.lastRun}.`;
          } else {
            p.status = 'Pending';
            p.outputSummary = 'Pending Integration — transparently skipped during execution.';
          }
        });
      } else if (stage >= 4) {
        this.reading.clear();
        upstream.plugins.forEach((p) => { p.status = p.connectionStatus === 'Connected' ? 'Synced' : 'Pending'; });
      }
      this.emit();
      await new Promise((resolve) => setTimeout(resolve, durations[stage]));
      if (this.store.activeExperimentId !== exp.id) {
        this.runningJarvis = null;
        return;
      }
    }

    const result = synthesizeOutput(jarvis, upstream, prompt);
    this.pushUndo(exp);

    if (options.regenerate) {
      const output = exp.nodes.find((n) => n.id === options.regenerate);
      if (output) {
        const next = (output.versions?.length || 1) + 1;
        output.versions = [...(output.versions ?? []), { label: `v${next}`, timestamp: result.timestamp, content: result.content }];
        output.activeVersion = output.versions.length - 1;
        output.chartData = result.chartData;
        output.status = 'Ready';
        this.revealed = output.id;
      }
    } else {
      const position = freeOutputPosition(jarvis, exp.nodes, exp.edges, this.dims);
      const type = jarvis.outputType || 'Growth Experiment';
      const output: ExpNode = {
        id: 'n-out-' + uid().slice(0, 6), type: 'outputNode', x: position.x, y: position.y, width: 365, title: `${type} (v1)`, status: 'Ready',
        outputType: type, sourceJarvisId: jarvis.id, activeVersion: 0, compareMode: false, chartData: result.chartData,
        versions: [{ label: 'v1', timestamp: result.timestamp, content: result.content }],
      };
      exp.nodes.push(output);
      exp.edges.push({ id: 'e-' + uid().slice(0, 7), source: jarvis.id, target: output.id });
      this.revealed = output.id;
    }

    jarvis.status = 'Synced';
    jarvis.stageIndex = -1;
    say('Jarvis', `Generated ${jarvis.outputType || 'output'} from ${upstream.inputs.length} connected source(s).`);
    this.runningJarvis = null;
    this.flowing.clear();
    this.reading.clear();
    this.commit(exp, { recordUndo: false });
    this.showToast('Experiment execution completed');
    setTimeout(() => { this.revealed = null; }, 500);
  }

  // --- voice ---

  toggleVoice(exp: Experiment, node: ExpNode) {
    const finish = (text: string, separator: string) => {
      node.transcript = (node.transcript ? node.transcript + separator : '') + text;
      this.recording = null;
      node.status = 'Synced';
      this.commit(exp);
    };
    if (this.recording === node.id) {
      this.recording = null;
      try {
        this.speech?.stop();
      } catch {}
      node.status = 'Ready';
      this.commit(exp);
      return;
    }
    this.recording = node.id;
    node.status = 'Reading';
    this.emit();

    const scope = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass };
    const Recognition = scope.SpeechRecognition || scope.webkitSpeechRecognition;
    if (Recognition) {
      try {
        const speech = new Recognition();
        speech.continuous = false;
        speech.interimResults = false;
        speech.onresult = (event) => finish(event.results[0]![0]!.transcript, ' ');
        speech.onerror = () => finish('Voice note: Test placing an interactive hero preview above the fold to increase self-serve demo requests.', '\n');
        speech.start();
        this.speech = speech;
        return;
      } catch {}
    }
    setTimeout(() => {
      if (this.recording !== node.id) return;
      finish('Voice memo: Let’s test a shorter hero copy angle paired with verified buyer metrics for Series A founders.', '\n');
      this.showToast('Voice transcript captured');
    }, 900);
  }
}

type RecognitionClass = new () => {
  continuous: boolean;
  interimResults: boolean;
  onresult: (event: { results: { transcript: string }[][] }) => void;
  onerror: () => void;
  start: () => void;
  stop: () => void;
};

export function downloadTextFile(filename: string, content: string, mime: string) {
  try {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([content], { type: mime }));
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  } catch {}
}
