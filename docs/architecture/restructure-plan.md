# Colift restructuring plan (for approval)

> Superseded: a React and Tailwind redesign was approved instead of "wrap now, port later". See [overview.md](overview.md). The audit still applies.

Audited `origin/main` at `3c123d3` on 31 December 2026. No source file has been moved or changed. The live site returned 200 at the time of the audit.

## 0. Where the repository differs from the brief

| The brief assumes | What is in the repository |
|---|---|
| Next.js, React, TypeScript, Tailwind | Next.js and React serve a static shell. Pages are plain JavaScript in `public/legacy/`. No TypeScript, no Tailwind, plain CSS. |
| Existing authentication | None. No users, sessions, workspaces or roles. |
| APIs and databases | None. No `fetch` calls and no `app/api`. All data is in the browser's `localStorage`. |
| Six agent dashboards | SEO and Code have UI. Socials, Outcome, Outbound and Ads are placeholder pages. |
| Secondary features | Calendar has UI. To-Do, Tasks and Analytics are placeholders. |
| Memory connectors and MCP | Interface mock-ups with sample data, including a made-up MCP token in `memory.js`. |

## 1. Audit

### Files

| File | Lines (about) | Contains |
|---|---|---|
| `public/legacy/dashboard.js` | 380 | Navigation, hash router, Overview page, Jarvis panel, icons |
| `public/legacy/memory.js` | 1860 | All seven Memory pages, sample data, storage, `escapeHtml` |
| `public/legacy/seo.js` | 1200 | SEO agent |
| `public/legacy/experimental.js` | 2360 | Experimental Board canvas |
| `public/legacy/experimental-data.js` | 590 | Its storage, templates and simulated execution |
| `public/legacy/boards.js` | 370 | Sketch Board, older Experimental Board, shared storage and ID helpers |
| `public/legacy/workflows.js` | 210 | Calendar **and** Code agent |
| `public/legacy/theme.js` | 70 | Light and dark theme |
| `components/`, `app/` | small | Page shell and script loader |
| `styles/*.css` | 7 files | One base sheet, one dark sheet, five feature sheets |

No tests, linting, type checking, CI workflows or CODEOWNERS.

### Coupling

1. **One global scope.** Every script shares globals and depends on load order.
2. **Helpers live in feature files.** Storage and ID helpers in `boards.js` are used by Memory, SEO, Calendar, Code and Experimental. `escapeHtml` in `memory.js` is used by SEO and Experimental.
3. **Cross-domain data access.** Experimental Board reads and writes Memory's `colift-company-knowledge` storage directly.
4. **Shared UI lives in domain stylesheets.** SEO uses about 20 classes from `memory.css`, plus some from `workflows.css` and `experimental.css`. Experimental uses some from `memory.css`.
5. **Features reach into the shell.** Scripts use the dashboard's globals (`workspace`, `navIcon`, `agents`, chat elements).
6. **Two Experimental Boards.** `experimental.js` is used; the version in `boards.js` is only a fallback.
7. **Separate theme setting.** Experimental Board keeps its own theme preference as well as the global one.

## 2. Key decision: how to get real domains without a rewrite

Real routes and domain folders need the pages to stop being global scripts.

- **Recommended: wrap now, port later.** Turn each script into ES modules inside its domain, exposing `mount(element, context)` which returns a cleanup function. A small React component on each route calls it. Markup, CSS and logic stay as they are. New code is TypeScript (`allowJs` covers the old). Each team ports its own domain to React when it next works on it heavily.
- Alternative: port everything to React and TypeScript first. Cleaner result, but it is a rewrite of about 7,000 lines with no tests to catch regressions, which the brief rules out.

No Tailwind either way: converting the CSS would risk visual changes.

## 3. Proposed structure

```
app/
  layout.tsx
  (workspace)/
    layout.tsx                 shell: sidebar, top bar, Jarvis panel
    page.tsx                   Overview (home)
    memory/                    page.tsx + company-knowledge, added-items,
                               collections, brain, connectors, mcp
    experimental-board/  sketchboard/
    agents/{socials,outcome,outbound,seo,code,ads}/
    todo/  calendar/  tasks/  analytics/
src/
  core/        navigation/  theme/  workspace/  config/
  domains/     memory/  experimental-board/  sketchboard/  agents/<name>/
  features/    todo/  calendar/  tasks/  analytics/
  integrations/contexo/  coco/
  shared/      components/  lib/  types/  styles/
tests/  docs/
```

Not created until there is something to put in them: `(auth)/login`, `(auth)/signup`, `app/api`, `core/auth`, `core/permissions`, and empty subfolders inside domains.

## 4. File migration map

| From | To |
|---|---|
| `components/shell-markup.js` | `src/core/navigation/` as React shell components |
| `components/LegacyDashboard.jsx` | replaced by `src/shared/components/LegacyMount.tsx` |
| `dashboard.js` router, sidebar, icons | `src/core/navigation/` (routes become Next.js routes) |
| `dashboard.js` Overview | `app/(workspace)/page.tsx` + `src/core/overview/` |
| `dashboard.js` Jarvis panel | `src/core/assistant/` |
| `theme.js` | `src/core/theme/` (the pre-paint part stays in `public/`) |
| `boards.js` storage and ID helpers | `src/shared/lib/` |
| `boards.js` Sketch Board | `src/domains/sketchboard/` |
| `boards.js` old Experimental Board | `src/domains/experimental-board/legacy-fallback.js` (kept) |
| `experimental.js`, `experimental-data.js` | `src/domains/experimental-board/` |
| `memory.js` | `src/domains/memory/`, split by page |
| `escapeHtml` | `src/shared/lib/` |
| `seo.js` | `src/domains/agents/seo/` |
| `workflows.js` Code agent | `src/domains/agents/code/` |
| `workflows.js` Calendar | `src/features/calendar/` |
| `style.css`, `dark.css` | `src/shared/styles/` |
| Feature stylesheets | with their domain; shared classes move to `src/shared/styles/` |
| `public/brand/` | stays |

### Routes

Old addresses keep working: `/` reads the hash and forwards it.

| Old | New |
|---|---|
| `/#overview` | `/` |
| `/#memory` | `/memory` |
| `/#contexto` | `/memory/added-items` |
| `/#memory-mcp` | `/memory/mcp` |
| other `/#<memory page>` | `/memory/<page>` |
| `/#to-do` | `/todo` |
| `/#sketch-board` | `/sketchboard` |
| `/#socials` … `/#ads` | `/agents/<name>` |
| `/#<anything else>` | `/<same name>` |

Storage keys do not change, so saved data carries over.

## 5. Domain boundaries

- A domain may import from `core`, `shared`, `integrations` and itself.
- Nothing imports a domain's internals; only its `index.ts`.
- Domains never import each other. `shared` imports no domain.
- Each `index.ts` exports a manifest: id, title, description, icon, routes and, later, COCO capabilities.
- Cross-domain data goes through a typed contract. First case: Experimental Board asks a `KnowledgeProvider` for company knowledge; Memory implements it; the app wires them together.
- Enforced by ESLint boundary rules plus a circular-import check.

## 6. Shared infrastructure

**Design system.** Thin React components that output the existing CSS classes, so nothing looks different.

| Need | Starting point |
|---|---|
| Buttons | `.pill-btn`, `.icon-button`, `.mem-btn` |
| Inputs | `.mem-field`, `.mem-search` |
| Cards | `.agent-card`, `.mem-hub-card` |
| Tables | SEO tables |
| Dialogs | Experimental Board modals |
| Dropdowns | native `select` |
| Navigation | sidebar and Memory tabs |
| Empty states | `.empty` |
| Loading and error states | new, in the same visual style, plus Next.js `loading` and `error` files |

**Workspace context.** One `useWorkspace()` returning a clearly labelled local placeholder. No login is built. When real authentication is chosen, only this changes. Every backend must still check permissions itself.

**Contexo.** `src/integrations/contexo/` holds types and a server-only client interface. No proxy route until there is real authentication, because an unauthenticated proxy would expose Contexo data. Contexo does not trust a Colift session by default; its credentials stay server-side and separate. The real types need Contexo's OpenAPI description.

**COCO.** A capability type (name, input and output schema, required permission, handler) that domains can list in their manifest. No chatbot, orchestration or MCP. COCO calls capabilities, never storage or databases.

## 7. Team collaboration

- **CODEOWNERS:** platform team for `core`, `shared`, `app/(workspace)/layout.tsx` and config; one owner per domain. Needs GitHub handles.
- **Branches:** short-lived `feature/<domain>-<topic>`, for example `feature/seo-rank-table`. Long-lived domain branches drift from `main`.
- **Main:** protected, pull requests only, checks required. A repository admin has to switch this on.
- **CI:** lint, type check, tests, build.
- **Tests:** unit tests beside each domain; one browser smoke test that opens every route.
- **Separate repositories:** a team copies the domain template and develops inside a clone of this repository where possible. If it must be separate, it follows the folder contract, matches the Next.js and React versions, imports only the public shared interfaces, and gets new dependencies approved.
- **New development tools needing approval:** TypeScript, ESLint and a boundary plugin, a unit test runner, Playwright.

## 8. Risks and order

| Risk | Mitigation |
|---|---|
| No tests, so moves can break things unnoticed | Add the route smoke test first |
| Others pushing to `main` during the move (earlier commits went straight to it) | Agree a short freeze, or move one domain per pull request |
| Turning globals into modules misses a hidden dependency | One domain at a time, then click through it |
| Hash links and saved data | Redirect table above; storage keys unchanged |
| Netlify deploy | Check the deploy preview of every pull request before merging |
| CSS order changes the look | Move styles last and compare screenshots in both themes |

**Order, one pull request each:**

1. Smoke test, CI, TypeScript setup.
2. Extract shared helpers and styles.
3. React shell, real routes, old-hash redirects (pages still mounted from the current scripts).
4. Move domains: Sketchboard, Calendar, Code, SEO, Experimental Board, Memory.
5. Placeholder domains, Contexo and COCO boundaries.
6. Boundary enforcement, CODEOWNERS, templates, final documentation.

## Decisions needed

1. Approve "wrap now, port later", with no Tailwind.
2. Is `/` the home Overview, with `/memory` as the Memory hub? (Recommended.)
3. Is COCO the new name for the current "Jarvis" panel? Nothing is renamed until you say.
4. Who owns each domain (GitHub handles)?
5. Can Contexo's API description be shared?
