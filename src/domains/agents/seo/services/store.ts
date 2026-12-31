import { storageGet, uid, writeJson } from '@/shared/lib/storage';
import { DEFAULT_SEO_STATE } from '../constants/data';
import type { KeywordIdea, SeoModel, SeoState, TrackedKeyword } from '../types';

const KEY = 'colift-seo-workspace';
export const STEP_ORDER = ['competitor', 'keywords', 'audit', 'agent', 'teammate', 'projects'];

export function readSeoState(): SeoState {
  try {
    const raw = storageGet(KEY);
    const fresh = structuredClone(DEFAULT_SEO_STATE);
    return raw ? { ...fresh, ...(JSON.parse(raw) as Partial<SeoState>) } : fresh;
  } catch {
    return structuredClone(DEFAULT_SEO_STATE);
  }
}

export function save(model: SeoModel, message?: string) {
  writeJson(KEY, model.state);
  if (message !== undefined) model.notice = message;
}

export function markStepDone(model: SeoModel, step: string, message: string) {
  const { state } = model;
  if (!state.completedSteps.includes(step)) state.completedSteps.push(step);
  state.skippedSteps = state.skippedSteps.filter((s) => s !== step);
  state.expandedStep = STEP_ORDER.find((id) => !state.completedSteps.includes(id) && !state.skippedSteps.includes(id)) ?? null;
  save(model, message);
}

export const activeProject = (state: SeoState) => state.projects.find((p) => p.id === state.activeProjectId) ?? state.projects[0]!;

export function keywordsFromSeed(seed: string): KeywordIdea[] {
  const base = seed.trim().toLowerCase();
  if (!base) return [];
  return (
    [
      [`best ${base}`, 6400, 44, '$7.80', 'Commercial', [30, 38, 44, 52, 60, 68]],
      [`${base} software`, 4900, 51, '$10.40', 'Commercial', [26, 32, 39, 44, 50, 58]],
      [`how to choose ${base}`, 3100, 22, '$3.60', 'Informational', [20, 26, 33, 41, 49, 62]],
      [`${base} pricing`, 2700, 36, '$9.20', 'Transactional', [24, 29, 31, 37, 45, 53]],
      [`${base} alternatives`, 3800, 39, '$8.90', 'Commercial', [19, 27, 36, 48, 57, 71]],
      [`${base} checklist`, 1850, 18, '$2.90', 'Informational', [15, 22, 31, 40, 54, 66]],
    ] as const
  ).map(([keyword, volume, kd, cpc, intent, trend]) => ({ keyword, volume, kd, cpc, intent, trend: [...trend] }));
}

export const trackKeyword = (model: SeoModel, keyword: Omit<TrackedKeyword, 'id' | 'serp'>) => {
  model.state.trackedKeywords.unshift({ id: 'rk-' + uid().slice(0, 6), ...keyword, serp: 'AI Overview' });
  save(model, `Added “${keyword.keyword}” to Rank Tracking.`);
};
