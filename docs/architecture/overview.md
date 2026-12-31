# Architecture overview

One Next.js application, built as a modular monolith.

## Two apps during the migration

| Route group | Serves | Built with |
|---|---|---|
| `app/(legacy)` | `/`, the working dashboard (hash links such as `/#seo`) | Plain JavaScript in `public/legacy`, CSS in `styles/` |
| `app/(workspace)` | `/memory`, `/agents/seo` and the other new routes | React, TypeScript, Tailwind |

Each has its own root layout, so Tailwind never changes how the current dashboard looks. Moving between them is a full page load. They share the saved theme.

The new routes show placeholders and are not linked from the current dashboard.

## Folders

| Folder | Holds |
|---|---|
| `app/` | Routes only. Pages compose a domain screen. |
| `src/core/` | Shell, navigation, theme; later auth, workspace, permissions, config |
| `src/domains/` | Memory, Experimental Board, Sketchboard, six agents |
| `src/features/` | To-Do, Calendar, Tasks, Analytics |
| `src/integrations/` | Contexo and COCO boundaries |
| `src/shared/` | Design system, tokens, types, helpers |
| `src/legacy/`, `public/legacy/`, `styles/` | The current dashboard, removed piece by piece |

`@/` means `src/`.

## Migrating a module

1. Build it in React inside its folder, using the legacy code named in its README as the reference.
2. Keep the existing behaviour and `localStorage` keys so saved data carries over.
3. When it matches, point the old hash link to the new route and delete the legacy code.

Shared helpers currently in `boards.js` (storage, IDs) and `memory.js` (`escapeHtml`) are used by several legacy scripts. Do not delete them until the last user has moved. Experimental Board also reads and writes Memory's `colift-company-knowledge` storage; replace that with a contract in `src/shared/types` when either side migrates.

When all have moved, `/` becomes the workspace home and the legacy folders are deleted.
