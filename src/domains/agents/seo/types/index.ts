export interface Project { id: string; name: string; domain: string; country: string; engine: string; crawlCadence: string }
export interface KeywordIdea { keyword: string; volume: number; kd: number; cpc: string; intent: string; trend: number[] }
export interface TrackedKeyword { id: string; keyword: string; position: number; delta: number; best: number; volume: number; url: string; device: string; serp: string }
export interface AuditIssue { id: string; severity: string; title: string; pages: number; category: string; fix: string; resolved: boolean }
export interface AiPrompt { id: string; prompt: string; chatgpt: string; claude: string; perplexity: string; googleAi: string }
export interface Backlink { id: string; sourceDomain: string; sourcePage: string; dr: number; anchor: string; target: string; type: string; status: string; firstSeen: string }

export interface SeoState {
  activeProjectId: string;
  projects: Project[];
  bannerDismissed: boolean;
  expandedStep: string | null;
  completedSteps: string[];
  skippedSteps: string[];
  teammates: string[];
  gscConnected: boolean;
  gscRange: string;
  seedKeyword: string;
  analyzedDomain: string;
  lastCrawl: string;
  keywordIdeas: KeywordIdea[];
  trackedKeywords: TrackedKeyword[];
  auditIssues: AuditIssue[];
  aiPrompts: AiPrompt[];
  backlinks: Backlink[];
}

/** Everything one screen render depends on. "rev" resets form fields after a change. */
export interface SeoModel {
  state: SeoState;
  /** The tool on screen. Changing it opens that tool's page. */
  section: string;
  settings: boolean;
  bot: string | null;
  notice: string;
  rev: number;
}

/** Applies a change and redraws. */
export type Draw = (change: (model: SeoModel) => void) => void;
