export interface ChartBar { label: string; value: number; display: string; predicted: boolean }
export interface OutputVersion { label: string; timestamp: string; content: string }
export interface ChatLine { sender: string; text: string }
export interface Approval { pluginName: string; action: string; reason: string; promptText?: string; regenerateOutputId?: string | null }

/** One card on the canvas. "type" decides which of the optional fields apply. */
export interface ExpNode {
  id: string;
  type: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  status?: string;
  collapsed?: boolean;
  content?: string;
  originalContent?: string;
  modifiedLocally?: boolean;
  sourceId?: string;
  category?: string;
  platform?: string;
  metrics?: string;
  hook?: string;
  links?: string[];
  pageType?: string;
  url?: string;
  insights?: string[];
  fileType?: string;
  fileName?: string;
  previewUrl?: string;
  transcript?: string;
  pluginId?: string;
  connectionStatus?: string;
  approvalRequired?: boolean;
  capability?: string;
  lastRun?: string;
  outputSummary?: string;
  role?: string;
  autoPlugins?: boolean;
  outputType?: string;
  prompt?: string;
  stageIndex?: number;
  approvalPending?: Approval | null;
  messages?: ChatLine[];
  sourceJarvisId?: string;
  activeVersion?: number;
  compareMode?: boolean;
  chartData?: ChartBar[];
  versions?: OutputVersion[];
  hypothesis?: string;
  result?: string;
}

export interface Edge { id: string; source: string; target: string }
export type Metadata = Record<string, string>;
export interface Snapshot { id: string; label: string; timestamp: string; nodes: ExpNode[]; edges: Edge[]; metadata: Metadata }
export interface Graph { category: string; description: string; metadata: Metadata; nodes: ExpNode[]; edges: Edge[] }

export interface Experiment extends Graph {
  id: string;
  name: string;
  starred: boolean;
  updatedAt: number;
  updatedLabel: string;
  viewport: { x: number; y: number; zoom: number };
  versions?: Snapshot[];
}

export interface Store { experiments: Experiment[]; activeExperimentId: string | null }
