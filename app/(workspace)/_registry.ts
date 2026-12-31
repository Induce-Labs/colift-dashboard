// The one place that lists every module. Navigation and tests read from it.
import { manifest as memory } from '@/domains/memory/manifest';
import { manifest as experimentalBoard } from '@/domains/experimental-board/manifest';
import { manifest as sketchboard } from '@/domains/sketchboard/manifest';
import { manifest as socials } from '@/domains/agents/socials/manifest';
import { manifest as outcome } from '@/domains/agents/outcome/manifest';
import { manifest as outbound } from '@/domains/agents/outbound/manifest';
import { manifest as seo } from '@/domains/agents/seo/manifest';
import { manifest as code } from '@/domains/agents/code/manifest';
import { manifest as ads } from '@/domains/agents/ads/manifest';
import { manifest as todo } from '@/features/todo/manifest';
import { manifest as calendar } from '@/features/calendar/manifest';
import { manifest as tasks } from '@/features/tasks/manifest';
import { manifest as analytics } from '@/features/analytics/manifest';

export const groups = [
  { label: 'Workspace', items: [memory, experimentalBoard, sketchboard] },
  { label: 'Agents', items: [socials, outcome, outbound, seo, code, ads] },
  { label: 'Tools', items: [todo, calendar, tasks, analytics] },
];
